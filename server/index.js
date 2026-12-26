import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs";
import os from "os";
import { fileURLToPath } from "url";
import { getDb, getDbPath, queryAll, queryOne, execute } from "./db.js";
import { initialResumeData, emptyResumeData } from "../src/data/initialData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5050;
const JWT_SECRET = process.env.JWT_SECRET || "resumify_super_secret_jwt_key_2026";

app.use(cors());
app.use(express.json({ limit: "25mb" }));

/**
 * Auth middleware: extracts Bearer token (or ?token= for PDF view/download links)
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const headerToken = authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  const queryToken = req.query.token || null;
  const token = headerToken || queryToken;

  if (!token) {
    return res.status(401).json({ error: "Authentication required. Please sign in." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired session. Please sign in again." });
  }
}

/**
 * Creates a starter resume in DB for a newly registered user
 */
function createStarterResumeForUser(db, userId, name, email, useSample = true) {
  const id = "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
  const now = new Date().toISOString();
  const baseData = JSON.parse(JSON.stringify(useSample ? initialResumeData : emptyResumeData));
  if (name) baseData.personalInfo.fullName = name;
  if (email) baseData.personalInfo.email = email;

  execute(
    db,
    `INSERT INTO resumes (id, user_id, title, template_id, theme_color, font_family, font_size, data_json, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      userId,
      `${name ? name.split(" ")[0] + "'s" : "My"} Professional Resume`,
      "luxe-gradient",
      "#4f46e5",
      "'Inter', sans-serif",
      13,
      JSON.stringify(baseData),
      now
    ]
  );

  return id;
}

function formatResumeRow(row) {
  if (!row) return null;
  let parsedData = {};
  try {
    parsedData = JSON.parse(row.data_json);
  } catch (e) {
    parsedData = {};
  }
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    templateId: row.template_id,
    themeColor: row.theme_color,
    fontFamily: row.font_family,
    fontSize: row.font_size,
    data: parsedData,
    lastModified: row.updated_at
  };
}

// ==========================================
// HEALTH CHECK & LAN DISCOVERY FOR MOBILE
// ==========================================
function getLanAddresses() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

app.get("/api/health", async (req, res) => {
  const db = await getDb();
  const usersCount = queryOne(db, "SELECT COUNT(*) as count FROM users")?.count || 0;
  res.json({
    status: "ok",
    database: "sqlite-connected",
    dbPath: getDbPath(),
    usersCount,
    lanUrls: getLanAddresses().map((ip) => `http://${ip}:5173`)
  });
});

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================
app.post("/api/auth/register", async (req, res) => {
  try {
    const db = await getDb();
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }
    if (password.length < 4) {
      return res.status(400).json({ error: "Password must be at least 4 characters." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = queryOne(db, "SELECT id FROM users WHERE email = ?", [normalizedEmail]);
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists. Please sign in." });
    }

    const userId = "user-" + Date.now();
    const passwordHash = await bcrypt.hash(password, 10);
    const createdAt = new Date().toISOString();
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=4f46e5&color=fff&bold=true`;

    execute(
      db,
      `INSERT INTO users (id, name, email, password_hash, avatar, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, name.trim(), normalizedEmail, passwordHash, avatar, createdAt]
    );

    // Give every new user a starter resume in the database
    createStarterResumeForUser(db, userId, name.trim(), normalizedEmail, true);

    const token = jwt.sign({ id: userId, email: normalizedEmail, name: name.trim() }, JWT_SECRET, { expiresIn: "30d" });

    res.status(201).json({
      token,
      user: { id: userId, name: name.trim(), email: normalizedEmail, avatar, createdAt }
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Failed to register account." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const db = await getDb();
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userRow = queryOne(db, "SELECT * FROM users WHERE email = ?", [normalizedEmail]);

    if (!userRow) {
      return res.status(401).json({ error: "No account found with this email." });
    }

    const valid = await bcrypt.compare(password, userRow.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "Incorrect password. Please try again." });
    }

    const token = jwt.sign(
      { id: userRow.id, email: userRow.email, name: userRow.name },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      token,
      user: {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        avatar: userRow.avatar,
        createdAt: userRow.created_at
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Failed to sign in." });
  }
});

app.post("/api/auth/demo", async (req, res) => {
  try {
    const db = await getDb();
    const demoEmail = "karthik.verma@example.com";
    let userRow = queryOne(db, "SELECT * FROM users WHERE email = ?", [demoEmail]);

    if (!userRow) {
      const userId = "user-demo-karthik";
      const passwordHash = await bcrypt.hash("demo1234", 10);
      const createdAt = new Date().toISOString();
      const avatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";

      execute(
        db,
        `INSERT INTO users (id, name, email, password_hash, avatar, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, "Karthik Verma", demoEmail, passwordHash, avatar, createdAt]
      );
      createStarterResumeForUser(db, userId, "Karthik Verma", demoEmail, true);
      userRow = queryOne(db, "SELECT * FROM users WHERE id = ?", [userId]);
    }

    const token = jwt.sign(
      { id: userRow.id, email: userRow.email, name: userRow.name },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      token,
      user: {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        avatar: userRow.avatar,
        createdAt: userRow.created_at
      }
    });
  } catch (err) {
    console.error("Demo login error:", err);
    res.status(500).json({ error: "Failed to start demo session." });
  }
});

app.get("/api/auth/me", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const userRow = queryOne(db, "SELECT id, name, email, avatar, created_at FROM users WHERE id = ?", [req.user.id]);
    if (!userRow) {
      return res.status(404).json({ error: "User not found." });
    }
    const resumeStats = queryOne(db, "SELECT COUNT(*) as count FROM resumes WHERE user_id = ?", [req.user.id]);
    const pdfStats = queryOne(db, "SELECT COUNT(*) as count FROM saved_pdfs WHERE user_id = ?", [req.user.id]);

    res.json({
      user: {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        avatar: userRow.avatar,
        createdAt: userRow.created_at,
        resumeCount: resumeStats?.count || 0,
        pdfCount: pdfStats?.count || 0
      }
    });
  } catch (err) {
    console.error("Get user error:", err);
    res.status(500).json({ error: "Failed to fetch profile." });
  }
});

// ==========================================
// RESUMES CRUD ROUTES (USER-SCOPED)
// ==========================================
app.get("/api/resumes", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const rows = queryAll(
      db,
      "SELECT * FROM resumes WHERE user_id = ? ORDER BY updated_at DESC",
      [req.user.id]
    );
    res.json({ resumes: rows.map(formatResumeRow) });
  } catch (err) {
    console.error("Fetch resumes error:", err);
    res.status(500).json({ error: "Failed to load resumes from database." });
  }
});

app.post("/api/resumes", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const { title, useSample, templateId, themeColor, fontFamily, fontSize, data } = req.body;
    const id = "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    const now = new Date().toISOString();

    let initialData = data;
    if (!initialData) {
      initialData = JSON.parse(JSON.stringify(useSample ? initialResumeData : emptyResumeData));
      if (!useSample) {
        initialData.personalInfo.fullName = req.user.name || "";
        initialData.personalInfo.email = req.user.email || "";
      }
    }

    execute(
      db,
      `INSERT INTO resumes (id, user_id, title, template_id, theme_color, font_family, font_size, data_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        req.user.id,
        (title || "Untitled Resume").trim(),
        templateId || "luxe-gradient",
        themeColor || "#4f46e5",
        fontFamily || "'Inter', sans-serif",
        fontSize || 13,
        JSON.stringify(initialData),
        now
      ]
    );

    const created = queryOne(db, "SELECT * FROM resumes WHERE id = ?", [id]);
    res.status(201).json({ resume: formatResumeRow(created) });
  } catch (err) {
    console.error("Create resume error:", err);
    res.status(500).json({ error: "Failed to create resume." });
  }
});

app.put("/api/resumes/:id", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;
    const existing = queryOne(db, "SELECT * FROM resumes WHERE id = ? AND user_id = ?", [id, req.user.id]);
    if (!existing) {
      return res.status(404).json({ error: "Resume not found." });
    }

    const { title, templateId, themeColor, fontFamily, fontSize, data } = req.body;
    const now = new Date().toISOString();

    execute(
      db,
      `UPDATE resumes
       SET title = ?, template_id = ?, theme_color = ?, font_family = ?, font_size = ?, data_json = ?, updated_at = ?
       WHERE id = ? AND user_id = ?`,
      [
        title !== undefined ? title : existing.title,
        templateId || existing.template_id,
        themeColor || existing.theme_color,
        fontFamily || existing.font_family,
        fontSize || existing.font_size,
        data ? JSON.stringify(data) : existing.data_json,
        now,
        id,
        req.user.id
      ]
    );

    const updated = queryOne(db, "SELECT * FROM resumes WHERE id = ?", [id]);
    res.json({ resume: formatResumeRow(updated) });
  } catch (err) {
    console.error("Update resume error:", err);
    res.status(500).json({ error: "Failed to update resume in database." });
  }
});

app.post("/api/resumes/:id/duplicate", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const existing = queryOne(db, "SELECT * FROM resumes WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    if (!existing) {
      return res.status(404).json({ error: "Resume not found." });
    }

    const newId = "resume-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    const now = new Date().toISOString();

    execute(
      db,
      `INSERT INTO resumes (id, user_id, title, template_id, theme_color, font_family, font_size, data_json, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        newId,
        req.user.id,
        `${existing.title} (Copy)`,
        existing.template_id,
        existing.theme_color,
        existing.font_family,
        existing.font_size,
        existing.data_json,
        now
      ]
    );

    const created = queryOne(db, "SELECT * FROM resumes WHERE id = ?", [newId]);
    res.status(201).json({ resume: formatResumeRow(created) });
  } catch (err) {
    console.error("Duplicate resume error:", err);
    res.status(500).json({ error: "Failed to duplicate resume." });
  }
});

app.delete("/api/resumes/:id", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const existing = queryOne(db, "SELECT id FROM resumes WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    if (!existing) {
      return res.status(404).json({ error: "Resume not found." });
    }

    execute(db, "DELETE FROM resumes WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    res.json({ success: true });
  } catch (err) {
    console.error("Delete resume error:", err);
    res.status(500).json({ error: "Failed to delete resume." });
  }
});

// ==========================================
// STORED PDF VAULT ROUTES (BINARY PDF ARCHIVE IN SQLITE)
// ==========================================
app.get("/api/pdfs", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const rows = queryAll(
      db,
      `SELECT id, user_id, resume_id, title, file_name, template_id, file_size, created_at
       FROM saved_pdfs WHERE user_id = ? ORDER BY created_at DESC`,
      [req.user.id]
    );
    res.json({
      pdfs: rows.map((r) => ({
        id: r.id,
        resumeId: r.resume_id,
        title: r.title,
        fileName: r.file_name,
        templateId: r.template_id,
        fileSize: r.file_size,
        createdAt: r.created_at
      }))
    });
  } catch (err) {
    console.error("List PDFs error:", err);
    res.status(500).json({ error: "Failed to fetch stored PDFs." });
  }
});

app.post("/api/pdfs", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const { resumeId, title, fileName, templateId, pdfBase64 } = req.body;

    if (!pdfBase64 || !fileName) {
      return res.status(400).json({ error: "Missing PDF data or filename." });
    }

    // Strip any data URI prefix if present
    const cleanBase64 = pdfBase64.includes(",") ? pdfBase64.split(",")[1] : pdfBase64;
    const buffer = Buffer.from(cleanBase64, "base64");
    const id = "pdf-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    const createdAt = new Date().toISOString();

    execute(
      db,
      `INSERT INTO saved_pdfs (id, user_id, resume_id, title, file_name, template_id, file_size, pdf_base64, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        req.user.id,
        resumeId || null,
        title || "Generated Resume PDF",
        fileName,
        templateId || "luxe-gradient",
        buffer.length,
        cleanBase64,
        createdAt
      ]
    );

    res.status(201).json({
      pdf: {
        id,
        resumeId: resumeId || null,
        title: title || "Generated Resume PDF",
        fileName,
        templateId: templateId || "luxe-gradient",
        fileSize: buffer.length,
        createdAt
      }
    });
  } catch (err) {
    console.error("Store PDF error:", err);
    res.status(500).json({ error: "Failed to store PDF in database." });
  }
});

app.get("/api/pdfs/:id/file", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const row = queryOne(
      db,
      "SELECT file_name, pdf_base64 FROM saved_pdfs WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );
    if (!row) {
      return res.status(404).json({ error: "PDF not found." });
    }

    const pdfBuffer = Buffer.from(row.pdf_base64, "base64");
    const disposition = req.query.download === "1" ? "attachment" : "inline";

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `${disposition}; filename="${row.file_name}"`);
    res.setHeader("Content-Length", pdfBuffer.length);
    res.send(pdfBuffer);
  } catch (err) {
    console.error("Serve PDF error:", err);
    res.status(500).json({ error: "Failed to serve stored PDF." });
  }
});

app.delete("/api/pdfs/:id", authenticateToken, async (req, res) => {
  try {
    const db = await getDb();
    const existing = queryOne(db, "SELECT id FROM saved_pdfs WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    if (!existing) {
      return res.status(404).json({ error: "PDF not found." });
    }

    execute(db, "DELETE FROM saved_pdfs WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    res.json({ success: true });
  } catch (err) {
    console.error("Delete PDF error:", err);
    res.status(500).json({ error: "Failed to delete stored PDF." });
  }
});

// Explicit 404 JSON handler for unknown /api routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.originalUrl}` });
});

// Serve production frontend build if available
const distDir = path.join(__dirname, "..", "dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distDir, "index.html"));
  });
}

// Start server after initializing SQLite DB
getDb()
  .then(() => {
    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log(`✅ Resumify Backend + SQLite Database running on http://127.0.0.1:${PORT}`);
    });
    server.on("error", (err) => {
      console.error("❌ Express server error:", err);
      process.exit(1);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to initialize SQLite database:", err);
    process.exit(1);
  });
