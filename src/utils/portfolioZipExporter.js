import JSZip from "jszip";
import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "./helpers";
import { extractPortfolioFields } from "../components/Portfolio/templates/portfolioTemplateHelpers";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function dataUrlToBinary(dataUrl) {
  const match = /^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/.exec(dataUrl || "");
  if (!match) return null;
  let ext = match[1].toLowerCase();
  if (ext === "jpeg") ext = "jpg";
  if (ext.includes("svg")) ext = "svg";
  return { ext, base64: match[2] };
}

function buildStylesCss(templateId, accentColor) {
  const isDark = templateId === "dark-futuristic";
  const isSerifHero = templateId === "minimal-professional";
  const bg = isDark ? "#020617" : isSerifHero ? "#fafaf9" : "#f8fafc";
  const surface = isDark ? "#0f172a" : "#ffffff";
  const text = isDark ? "#f1f5f9" : "#0f172a";
  const muted = isDark ? "#94a3b8" : "#475569";
  const border = isDark ? "#1e293b" : "#e2e8f0";

  return `:root {
  --bg: ${bg};
  --surface: ${surface};
  --text: ${text};
  --muted: ${muted};
  --border: ${border};
  --accent: ${accentColor || "#2563eb"};
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: ${isSerifHero ? "'Georgia', serif" : "'Inter', system-ui, -apple-system, sans-serif"};
  line-height: 1.6;
}
a { color: inherit; text-decoration: none; }
.container { max-width: 1040px; margin: 0 auto; padding: 0 1.25rem; }

/* Navigation */
.site-header {
  position: sticky; top: 0; z-index: 40;
  background: ${isDark ? "rgba(2, 6, 23, 0.9)" : "rgba(255, 255, 255, 0.92)"};
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}
.nav-inner {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.9rem 1.25rem; max-width: 1040px; margin: 0 auto;
}
.brand { font-weight: 800; font-size: 1rem; letter-spacing: -0.02em; }
.nav-links { display: flex; gap: 1.5rem; font-size: 0.875rem; font-weight: 500; color: var(--muted); }
.nav-links a:hover { color: var(--text); }
.menu-btn { display: none; background: none; border: 1px solid var(--border); color: var(--text); padding: 0.35rem 0.65rem; border-radius: 6px; cursor: pointer; }

@media (max-width: 720px) {
  .menu-btn { display: inline-block; }
  .nav-links {
    display: none; flex-direction: column; position: absolute; top: 100%; left: 0; right: 0;
    background: var(--surface); border-bottom: 1px solid var(--border); padding: 1rem 1.25rem;
  }
  .nav-links.open { display: flex; }
}

/* Hero */
.hero {
  padding: 4.5rem 0;
  border-bottom: 1px solid var(--border);
  ${templateId === "creative-designer" ? `background: var(--accent); color: #ffffff;` : ""}
  ${templateId === "corporate-portfolio" ? `background: #0f172a; color: #ffffff;` : ""}
}
.hero-grid { display: flex; align-items: center; gap: 2.5rem; flex-wrap: wrap; }
.hero-copy { flex: 1; min-width: 260px; }
.hero-badge {
  display: inline-block; font-size: 0.75rem; font-weight: 700; padding: 0.25rem 0.75rem;
  border-radius: 999px; margin-bottom: 0.9rem;
  background: ${templateId === "creative-designer" ? "rgba(255,255,255,0.2)" : "var(--accent)"};
  color: #ffffff;
}
.hero h1 { font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 800; line-height: 1.15; margin-bottom: 0.75rem; }
.hero-intro { font-size: 1.05rem; max-width: 600px; opacity: 0.88; margin-bottom: 1.5rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.25rem; }
.btn {
  display: inline-flex; align-items: center; gap: 0.45rem;
  padding: 0.65rem 1.15rem; border-radius: 8px; font-size: 0.875rem; font-weight: 600;
  cursor: pointer; border: 1px solid transparent; transition: transform 0.15s ease, opacity 0.15s ease;
}
.btn:hover { transform: translateY(-1px); opacity: 0.94; }
.btn-primary {
  background: ${templateId === "creative-designer" ? "#ffffff" : "var(--accent)"};
  color: ${templateId === "creative-designer" ? "#0f172a" : "#ffffff"};
}
.btn-secondary {
  background: var(--surface); color: var(--text); border-color: var(--border);
}
.hero-photo {
  width: 170px; height: 170px; border-radius: ${templateId === "dark-futuristic" || templateId === "minimal-professional" ? "999px" : "20px"};
  object-fit: cover; border: 3px solid rgba(255,255,255,0.35); box-shadow: 0 18px 36px rgba(0,0,0,0.18);
}
.social-row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.social-pill {
  font-size: 0.8rem; font-weight: 600; padding: 0.35rem 0.75rem; border-radius: 6px;
  border: 1px solid var(--border); background: ${templateId === "creative-designer" ? "rgba(0,0,0,0.22)" : "var(--surface)"};
}

/* Sections */
.section { padding: 3.25rem 0; border-bottom: 1px solid var(--border); }
.section-title { font-size: 1.35rem; font-weight: 800; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.6rem; }
.section-title::before { content: ""; width: 4px; height: 1.25rem; border-radius: 4px; background: var(--accent); display: inline-block; }
.grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; }
.card {
  background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
  padding: 1.25rem; transition: transform 0.18s ease;
}
.card:hover { transform: translateY(-2px); }
.proj-img { width: 100%; height: 185px; object-fit: cover; border-radius: 10px; margin-bottom: 0.9rem; border: 1px solid var(--border); }
.tags { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0.5rem 0 0.75rem; }
.tag { font-size: 0.75rem; font-weight: 600; padding: 0.2rem 0.55rem; border-radius: 6px; background: ${isDark ? "#1e293b" : "#f1f5f9"}; color: var(--muted); }
.links-row { display: flex; gap: 1rem; margin-top: 0.9rem; font-size: 0.85rem; font-weight: 600; }
.links-row a { color: var(--accent); }
.links-row a:hover { text-decoration: underline; }

/* Skill Bars */
.skill-item { margin-bottom: 0.75rem; }
.skill-head { display: flex; justify-content: space-between; font-size: 0.82rem; font-weight: 600; margin-bottom: 0.25rem; }
.skill-track { height: 7px; border-radius: 999px; background: ${isDark ? "#1e293b" : "#e2e8f0"}; overflow: hidden; }
.skill-fill { height: 100%; border-radius: 999px; background: var(--accent); }

/* Contact Form */
.contact-form { display: grid; gap: 0.8rem; max-width: 520px; margin-top: 1rem; }
.input {
  width: 100%; padding: 0.65rem 0.85rem; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg); color: var(--text); font: inherit; font-size: 0.9rem;
}
.reveal { opacity: 0; transform: translateY(12px); transition: opacity 0.45s ease, transform 0.45s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

footer { text-align: center; padding: 2rem 1rem; font-size: 0.82rem; color: var(--muted); }
`;
}

function buildScriptJs(email) {
  return `// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

// Smooth Reveal Animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Contact Form Mailto Composer
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const senderName = document.getElementById("cf-name")?.value || "";
    const subject = encodeURIComponent(document.getElementById("cf-subject")?.value || "Portfolio Inquiry");
    const message = encodeURIComponent(
      "From: " + senderName + "\\n\\n" + (document.getElementById("cf-message")?.value || "")
    );
    const targetEmail = "${escapeHtml(email || "")}";
    if (targetEmail) {
      window.location.href = "mailto:" + targetEmail + "?subject=" + subject + "&body=" + message;
    } else {
      alert("Message prepared. Add an email address in the Contact settings to enable direct mailto links.");
    }
  });
}
`;
}

function buildResumeHtml(resumeData, portfolioData) {
  const r = resumeData || {};
  const info = r.personalInfo || {};
  const pProfile = portfolioData?.personalProfile || {};
  const name = info.fullName || pProfile.fullName || "Resume";
  const title = info.jobTitle || pProfile.jobTitle || "";
  const email = info.email || pProfile.email || "";
  const phone = info.phone || pProfile.phone || "";
  const location = info.location || pProfile.location || "";
  const summary = r.summary || r.careerObjective || pProfile.aboutMe || "";

  const tech = Array.isArray(r.technicalSkills) ? r.technicalSkills : [];
  const soft = Array.isArray(r.softSkills) ? r.softSkills : [];
  const exps = Array.isArray(r.experiences) ? r.experiences : [];
  const edus = Array.isArray(r.education) ? r.education : [];
  const projs = Array.isArray(r.projects) ? r.projects : [];

  const emailHref = normalizeMailtoUrl(email);
  const phoneHref = normalizeTelUrl(phone);
  const ghUrl = normalizeUrl(info.github, "github");
  const liUrl = normalizeUrl(info.linkedin, "linkedin");
  const webUrl = normalizeUrl(info.website, "website");
  const metaParts = [
    emailHref ? `<a href="${escapeHtml(emailHref)}" style="color:#1d4ed8;text-decoration:none;">${escapeHtml(email)}</a>` : (email ? escapeHtml(email) : ""),
    phoneHref ? `<a href="${escapeHtml(phoneHref)}" style="color:#1d4ed8;text-decoration:none;">${escapeHtml(phone)}</a>` : (phone ? escapeHtml(phone) : ""),
    location ? escapeHtml(location) : "",
    liUrl ? `<a href="${escapeHtml(liUrl)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8;text-decoration:none;">LinkedIn</a>` : "",
    ghUrl ? `<a href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8;text-decoration:none;">GitHub</a>` : "",
    webUrl ? `<a href="${escapeHtml(webUrl)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8;text-decoration:none;">Portfolio</a>` : ""
  ].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(name)} — Resume</title>
  <style>
    @page { size: A4 portrait; margin: 12mm; }
    body { font-family: 'Inter', system-ui, sans-serif; color: #111827; max-width: 820px; margin: 2rem auto; padding: 0 1.5rem; line-height: 1.5; }
    .toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #e5e7eb; }
    .btn { background: #0f172a; color: #fff; border: none; padding: 0.55rem 1rem; border-radius: 6px; font-weight: 600; cursor: pointer; text-decoration: none; font-size: 0.85rem; }
    h1 { margin: 0; font-size: 1.9rem; }
    h2 { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.06em; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-top: 1.5rem; }
    .meta { color: #475569; font-size: 0.9rem; margin-top: 0.35rem; }
    .item { margin-bottom: 0.9rem; }
    .item-head { display: flex; justify-content: space-between; font-weight: 700; gap: 1rem; }
    @media print { .toolbar { display: none; } body { margin: 0; padding: 0; } }
  </style>
</head>
<body>
  <div class="toolbar">
    <a href="index.html" style="color:#1d4ed8;font-size:0.85rem;font-weight:600;">&larr; Back to Portfolio</a>
    <button class="btn" onclick="window.print()">Print / Save as PDF (A4)</button>
  </div>
  <h1>${escapeHtml(name)}</h1>
  ${title ? `<div style="font-weight:600;color:#1d4ed8;">${escapeHtml(title)}</div>` : ""}
  <div class="meta">${metaParts.join(" · ")}</div>
  ${summary ? `<h2>Summary</h2><p>${escapeHtml(summary)}</p>` : ""}
  ${(tech.length > 0 || soft.length > 0) ? `<h2>Skills</h2><p>${tech.length ? `<strong>Technical:</strong> ${escapeHtml(tech.join(", "))}<br/>` : ""}${soft.length ? `<strong>Soft:</strong> ${escapeHtml(soft.join(", "))}` : ""}</p>` : ""}
  ${exps.length ? `<h2>Experience</h2>${exps.map((e) => `<div class="item"><div class="item-head"><span>${escapeHtml(e.role)} — ${escapeHtml(e.company)}</span><span>${escapeHtml(e.startDate)} – ${e.current ? "Present" : escapeHtml(e.endDate)}</span></div><p>${escapeHtml(e.description)}</p></div>`).join("")}` : ""}
  ${projs.length ? `<h2>Projects</h2>${projs.map((p) => {
    const pGit = normalizeUrl(p.githubUrl, "github");
    const pLive = normalizeUrl(p.liveUrl, "website");
    const pLinks = [
      pGit ? `<a href="${escapeHtml(pGit)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8;font-size:0.82rem;">GitHub</a>` : "",
      pLive ? `<a href="${escapeHtml(pLive)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8;font-size:0.82rem;">Live</a>` : ""
    ].filter(Boolean).join(" · ");
    return `<div class="item"><div class="item-head"><span>${escapeHtml(p.name)}${pLinks ? ` (${pLinks})` : ""}</span><span>${escapeHtml(p.techStack)}</span></div><p>${escapeHtml(p.description)}</p></div>`;
  }).join("")}` : ""}
  ${edus.length ? `<h2>Education</h2>${edus.map((ed) => `<div class="item"><div class="item-head"><span>${escapeHtml(ed.degree)}</span><span>${escapeHtml(ed.startDate)} – ${escapeHtml(ed.endDate)}</span></div><div>${escapeHtml(ed.institution)}</div></div>`).join("")}` : ""}
</body>
</html>`;
}

export async function exportPortfolioZip({
  portfolioData,
  resumeData,
  templateId = "modern-dev",
  accentColor = "#2563eb"
}) {
  const zip = new JSZip();
  const assetsFolder = zip.folder("assets");

  const {
    profile, socialItems, skillGroups, projects, education,
    experience, certifications, achievements, services, contactInfo, customSections
  } = extractPortfolioFields(portfolioData);

  // Extract profile photo asset
  let profileImgPath = "";
  if (profile.showPhoto && profile.photoUrl) {
    const parsed = dataUrlToBinary(profile.photoUrl);
    if (parsed) {
      profileImgPath = `assets/profile.${parsed.ext}`;
      assetsFolder.file(`profile.${parsed.ext}`, parsed.base64, { base64: true });
    } else if (/^https?:\/\//i.test(profile.photoUrl)) {
      profileImgPath = profile.photoUrl;
    }
  }

  // Extract project image assets
  const projectImgPaths = {};
  projects.forEach((proj, idx) => {
    if (proj.imageUrl) {
      const parsed = dataUrlToBinary(proj.imageUrl);
      if (parsed) {
        const fileName = `project-${idx + 1}.${parsed.ext}`;
        assetsFolder.file(fileName, parsed.base64, { base64: true });
        projectImgPaths[proj.id] = `assets/${fileName}`;
      } else if (/^https?:\/\//i.test(proj.imageUrl)) {
        projectImgPaths[proj.id] = proj.imageUrl;
      }
    }
  });

  const hasResumeBtn = profile.includeResumeDownload !== false;
  if (hasResumeBtn) {
    zip.file("resume.html", buildResumeHtml(resumeData, portfolioData));
  }

  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(profile.fullName || "Portfolio")}${profile.jobTitle ? ` — ${escapeHtml(profile.jobTitle)}` : ""}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="nav-inner">
      <a href="#" class="brand">${escapeHtml(profile.fullName || "Portfolio")}</a>
      <button id="menu-toggle" class="menu-btn" aria-label="Toggle Menu">Menu</button>
      <nav id="nav-links" class="nav-links">
        ${profile.aboutMe ? `<a href="#about">About</a>` : ""}
        ${skillGroups.length ? `<a href="#skills">Skills</a>` : ""}
        ${projects.length ? `<a href="#projects">Projects</a>` : ""}
        ${experience.length ? `<a href="#experience">Experience</a>` : ""}
        ${education.length ? `<a href="#education">Education</a>` : ""}
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>

  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${profile.jobTitle ? `<span class="hero-badge">${escapeHtml(profile.jobTitle)}</span>` : ""}
        <h1>${escapeHtml(profile.fullName || "Welcome")}</h1>
        ${profile.shortIntro ? `<p class="hero-intro">${escapeHtml(profile.shortIntro)}</p>` : ""}
        <div class="hero-actions">
          ${projects.length ? `<a href="#projects" class="btn btn-primary">View Projects</a>` : ""}
          ${hasResumeBtn ? `<a href="resume.html" class="btn btn-secondary">View / Download Resume</a>` : ""}
        </div>
        ${socialItems.length ? `<div class="social-row">${socialItems.map((s) => `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`).join("")}</div>` : ""}
      </div>
      ${profileImgPath ? `<img class="hero-photo" src="${escapeHtml(profileImgPath)}" alt="${escapeHtml(profile.fullName || "Profile")}" />` : ""}
    </div>
  </section>

  <main>
    ${profile.aboutMe ? `<section id="about" class="section reveal"><div class="container"><h2 class="section-title">About Me</h2><p style="white-space:pre-line;max-width:760px;">${escapeHtml(profile.aboutMe)}</p></div></section>` : ""}

    ${services.length ? `<section id="services" class="section reveal"><div class="container"><h2 class="section-title">Services</h2><div class="grid-2">${services.map((s) => `<div class="card"><h3>${escapeHtml(s.title)}</h3><p style="margin-top:0.4rem;color:var(--muted);font-size:0.9rem;">${escapeHtml(s.description)}</p></div>`).join("")}</div></div></section>` : ""}

    ${skillGroups.length ? `<section id="skills" class="section reveal"><div class="container"><h2 class="section-title">Skills</h2><div class="grid-2">${skillGroups.map((g) => `<div class="card"><h3 style="margin-bottom:0.85rem;font-size:0.95rem;">${escapeHtml(g.title)}</h3>${g.items.map((item) => `<div class="skill-item"><div class="skill-head"><span>${escapeHtml(item.name)}</span><span>${item.level}%</span></div><div class="skill-track"><div class="skill-fill" style="width:${item.level}%"></div></div></div>`).join("")}</div>`).join("")}</div></div></section>` : ""}

    ${projects.length ? `<section id="projects" class="section reveal"><div class="container"><h2 class="section-title">Projects</h2><div class="grid-2">${projects.map((p) => {
      const gitUrl = normalizeUrl(p.githubUrl, "github");
      const liveUrl = normalizeUrl(p.liveUrl, "website");
      const imgSrc = projectImgPaths[p.id];
      const techs = (p.technologies || "").split(",").map((t) => t.trim()).filter(Boolean);
      return `<article class="card">${imgSrc ? `<img class="proj-img" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.name)}" />` : ""}<h3>${escapeHtml(p.name)}</h3>${techs.length ? `<div class="tags">${techs.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>` : ""}<p style="color:var(--muted);font-size:0.9rem;">${escapeHtml(p.description)}</p><div class="links-row">${gitUrl ? `<a href="${escapeHtml(gitUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ""}${liveUrl ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ""}</div></article>`;
    }).join("")}</div></div></section>` : ""}

    ${experience.length ? `<section id="experience" class="section reveal"><div class="container"><h2 class="section-title">Experience</h2><div class="grid-2">${experience.map((e) => `<div class="card"><h3>${escapeHtml(e.role)}</h3><div style="color:var(--muted);font-size:0.85rem;margin-bottom:0.45rem;">${escapeHtml([e.companyName, e.duration].filter(Boolean).join(" · "))}</div><p style="font-size:0.9rem;">${escapeHtml(e.description)}</p></div>`).join("")}</div></div></section>` : ""}

    ${education.length ? `<section id="education" class="section reveal"><div class="container"><h2 class="section-title">Education</h2><div class="grid-2">${education.map((ed) => `<div class="card"><h3>${escapeHtml(ed.degree)}${ed.department ? ` — ${escapeHtml(ed.department)}` : ""}</h3><div style="color:var(--muted);font-size:0.85rem;">${escapeHtml([ed.collegeName, ed.academicYear].filter(Boolean).join(" · "))}</div>${ed.achievements ? `<p style="font-size:0.88rem;margin-top:0.4rem;">${escapeHtml(ed.achievements)}</p>` : ""}</div>`).join("")}</div></div></section>` : ""}

    ${(certifications.length || achievements.length) ? `<section class="section reveal"><div class="container"><h2 class="section-title">Certifications & Achievements</h2><div class="grid-2">${certifications.map((c) => {
      const cUrl = normalizeUrl(c.url, "website");
      return `<div class="card"><strong>${cUrl ? `<a href="${escapeHtml(cUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">${escapeHtml(c.name)} &#8599;</a>` : escapeHtml(c.name)}</strong><div style="color:var(--muted);font-size:0.85rem;">${escapeHtml([c.issuer, c.year].filter(Boolean).join(" · "))}</div></div>`;
    }).join("")}${achievements.map((a) => `<div class="card"><strong>${escapeHtml(a.title)}</strong>${a.description ? `<p style="color:var(--muted);font-size:0.85rem;margin-top:0.25rem;">${escapeHtml(a.description)}</p>` : ""}</div>`).join("")}</div></div></section>` : ""}

    ${customSections.map((sec) => `<section class="section reveal"><div class="container"><h2 class="section-title">${escapeHtml(sec.title)}</h2><p style="white-space:pre-line;">${escapeHtml(sec.content)}</p></div></section>`).join("")}

    <section id="contact" class="section reveal">
      <div class="container">
        <h2 class="section-title">${escapeHtml(contactInfo.heading || "Contact")}</h2>
        ${contactInfo.availability ? `<p style="color:var(--accent);font-weight:600;margin-bottom:0.4rem;">${escapeHtml(contactInfo.availability)}</p>` : ""}
        ${contactInfo.note ? `<p style="color:var(--muted);margin-bottom:0.9rem;">${escapeHtml(contactInfo.note)}</p>` : ""}
        <div style="display:flex;flex-wrap:wrap;gap:1.25rem;font-size:0.92rem;margin-bottom:1rem;">
          ${normalizeMailtoUrl(profile.email) ? `<a href="${escapeHtml(normalizeMailtoUrl(profile.email))}"><strong>Email:</strong> ${escapeHtml(profile.email)}</a>` : ""}
          ${normalizeTelUrl(profile.phone) ? `<a href="${escapeHtml(normalizeTelUrl(profile.phone))}"><strong>Phone:</strong> ${escapeHtml(profile.phone)}</a>` : ""}
          ${profile.location ? `<span><strong>Location:</strong> ${escapeHtml(profile.location)}</span>` : ""}
        </div>
        ${contactInfo.enableContactForm !== false ? `<form id="contact-form" class="contact-form"><input id="cf-name" class="input" type="text" placeholder="Your Name" required /><input id="cf-subject" class="input" type="text" placeholder="Subject" required /><textarea id="cf-message" class="input" rows="4" placeholder="Your message..." required></textarea><button type="submit" class="btn btn-primary" style="width:fit-content;">Send Email</button></form>` : ""}
      </div>
    </section>
  </main>

  <footer>
    ${profile.fullName ? `${escapeHtml(profile.fullName)} · Built with ResumePortal` : "Built with ResumePortal"}
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

  const readmeMd = `# ${profile.fullName ? `${profile.fullName} — Portfolio Website` : "Personal Portfolio Website"}

Generated with **ResumePortal** (No-login static site bundle).

## Contents
- \`index.html\` — Responsive portfolio website
- \`styles.css\` — Custom styling & theme palette (\`${templateId}\`)
- \`script.js\` — Navigation drawer, reveal animations, and mailto form handler
${hasResumeBtn ? "- `resume.html` — Printable A4 resume connected to your portfolio\n" : ""}- \`assets/\` — Uploaded images (profile photo & project screenshots)

## How to Run Locally
1. Extract the ZIP folder.
2. Open \`index.html\` directly in any web browser, or run a static server:
   \`\`\`bash
   npx serve .
   \`\`\`

## Free Deployment Options
- **GitHub Pages**: Create a repository on GitHub, upload all extracted files, then open **Settings -> Pages -> Deploy from main branch**.
- **Netlify Drop**: Go to https://app.netlify.com/drop and drag the extracted folder onto the page.
- **Vercel**: Run \`npx vercel\` inside the extracted folder.
`;

  zip.file("index.html", indexHtml);
  zip.file("styles.css", buildStylesCss(templateId, accentColor));
  zip.file("script.js", buildScriptJs(profile.email));
  zip.file("README.md", readmeMd);

  const blob = await zip.generateAsync({ type: "blob" });
  const slug = (profile.fullName || "portfolio")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const fileName = `${slug || "portfolio"}-website.zip`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);

  return { fileName, fileSize: blob.size };
}
