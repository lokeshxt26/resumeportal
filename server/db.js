import initSqlJs from "sql.js";
import fs from "fs";
import path from "path";
import os from "os";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Store SQLite DB in a durable home folder (or DB_PATH env var) so project folder updates never wipe accounts
const DEFAULT_DB_DIR = path.join(os.homedir(), ".resumify-data");
const DB_PATH = process.env.DB_PATH || path.join(DEFAULT_DB_DIR, "resumify.db");

let dbInstance = null;

/**
 * Initializes the SQLite database (via sql.js) and ensures schema tables exist.
 */
export async function getDb() {
  if (dbInstance) return dbInstance;

  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  // Migrate legacy local server/resumify.db if present and durable DB doesn't exist yet
  const legacyPath = path.join(__dirname, "resumify.db");
  if (!fs.existsSync(DB_PATH) && fs.existsSync(legacyPath)) {
    fs.copyFileSync(legacyPath, DB_PATH);
  }

  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
  }

  dbInstance.run(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      avatar TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS resumes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      template_id TEXT NOT NULL DEFAULT 'corporate',
      theme_color TEXT NOT NULL DEFAULT '#1b365d',
      font_family TEXT NOT NULL DEFAULT '''Inter'', sans-serif',
      font_size INTEGER NOT NULL DEFAULT 13,
      data_json TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS saved_pdfs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      resume_id TEXT,
      title TEXT NOT NULL,
      file_name TEXT NOT NULL,
      template_id TEXT NOT NULL,
      file_size INTEGER NOT NULL,
      pdf_base64 TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  persistDb();
  return dbInstance;
}

export function getDbPath() {
  return DB_PATH;
}

/**
 * Writes the in-memory SQLite database buffer to disk.
 */
export function persistDb() {
  if (!dbInstance) return;
  const data = dbInstance.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

/**
 * Helper to execute a SELECT query and return an array of plain objects.
 */
export function queryAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

/**
 * Helper to execute a SELECT query and return the first row or null.
 */
export function queryOne(db, sql, params = []) {
  const rows = queryAll(db, sql, params);
  return rows.length > 0 ? rows[0] : null;
}

/**
 * Helper to run INSERT/UPDATE/DELETE and persist immediately to disk.
 */
export function execute(db, sql, params = []) {
  db.run(sql, params);
  persistDb();
}
