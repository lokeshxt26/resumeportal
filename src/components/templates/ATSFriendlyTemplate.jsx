import React from "react";
import { cleanDisplayUrl, normalizeUrl } from "../../utils/helpers";
import { extractResumeFields } from "./resumeHelpers";
import { formatRange, renderBullets, normalizeAchievement, getOrderedSectionKeys } from "./templateShared";

/**
 * Pure single-column, high-parseability ATS-Friendly Resume Template.
 * Every contact field, social link, project URL, and certification credential is
 * rendered as a proper clickable HTML anchor element (`mailto:`, `tel:`, `https://`).
 */
export default function ATSFriendlyTemplate({
  data,
  themeColor = "#111827",
  secondaryColor = "#1d4ed8",
  fontFamily = "'Inter', sans-serif",
  fontSize = 11.8,
  pageCount = 1,
  showPhoto = false,
  sectionOrder
}) {
  const {
    personalInfo, careerObjective, summary, experiences, education,
    technicalSkills, softSkills, skills, projects, certifications,
    languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data, { showPhoto, sectionOrder });

  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const paddingCls = pageCount === 1 ? "px-9 py-7" : "px-10 py-9";
  const ordered = getOrderedSectionKeys(sectionOrder, [
    "summary", "skills", "experience", "projects", "education", "certifications", "achievements", "languages", "hobbies", "custom"
  ]);

  // Build real clickable contact parts for the single-line ATS header
  const contactParts = [];
  if (personalInfo.location) {
    contactParts.push(<span key="loc">{personalInfo.location}</span>);
  }
  if (personalInfo.phone) {
    contactParts.push(
      links.phoneHref ? (
        <a key="tel" href={links.phoneHref} className="hover:underline" style={{ color: secondaryColor }}>
          {personalInfo.phone}
        </a>
      ) : (
        <span key="tel">{personalInfo.phone}</span>
      )
    );
  }
  if (personalInfo.email) {
    contactParts.push(
      links.emailHref ? (
        <a key="mail" href={links.emailHref} className="hover:underline" style={{ color: secondaryColor }}>
          {personalInfo.email}
        </a>
      ) : (
        <span key="mail">{personalInfo.email}</span>
      )
    );
  }
  if (links.linkedinUrl) {
    contactParts.push(
      <a key="li" href={links.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
        {cleanDisplayUrl(links.linkedinUrl)}
      </a>
    );
  }
  if (links.githubUrl) {
    contactParts.push(
      <a key="gh" href={links.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
        {cleanDisplayUrl(links.githubUrl)}
      </a>
    );
  }
  if (links.websiteUrl) {
    contactParts.push(
      <a key="web" href={links.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
        {cleanDisplayUrl(links.websiteUrl)}
      </a>
    );
  }
  if (links.youtubeUrl) {
    contactParts.push(
      <a key="yt" href={links.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
        {cleanDisplayUrl(links.youtubeUrl)}
      </a>
    );
  }
  if (links.instagramUrl) {
    contactParts.push(
      <a key="ig" href={links.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
        {cleanDisplayUrl(links.instagramUrl)}
      </a>
    );
  }

  const SectionHead = ({ title }) => (
    <h2
      className="text-[11px] font-bold uppercase tracking-wider border-b pb-0.5 mb-2"
      style={{ color: themeColor, borderColor: "#64748b" }}
    >
      {title}
    </h2>
  );

  const blocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="mb-3.5 break-inside-avoid">
        <SectionHead title={summary && careerObjective ? "Objective & Summary" : careerObjective ? "Career Objective" : "Professional Summary"} />
        {careerObjective && <p className="text-[11px] text-slate-900 leading-relaxed mb-1">{careerObjective}</p>}
        {summary && <p className="text-[11px] text-slate-900 leading-relaxed">{summary}</p>}
      </section>
    ),
    skills: (technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0) && (
      <section key="skills" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Skills" />
        <div className="space-y-1 text-[10.8px] text-slate-900">
          {technicalSkills.length > 0 && (
            <p><strong>Technical Skills:</strong> {technicalSkills.join(", ")}</p>
          )}
          {skills.map((grp) => (
            <p key={grp.id || grp.category}>
              <strong>{grp.category}:</strong> {(grp.items || []).join(", ")}
            </p>
          ))}
          {softSkills.length > 0 && (
            <p><strong>Soft Skills:</strong> {softSkills.join(", ")}</p>
          )}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Work Experience" />
        <div className="space-y-3">
          {experiences.map((exp) => {
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-[11.5px] text-black">{exp.role || "Role"}</span>
                  <span className="text-[10.5px] text-slate-700 whitespace-nowrap">
                    {formatRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                <div className="text-[10.8px] font-medium text-slate-800">
                  {[exp.company, exp.location].filter(Boolean).join(" | ")}
                </div>
                {bullets.length > 0 && (
                  <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[10.6px] text-slate-900 leading-snug">
                    {bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Projects" />
        <div className="space-y-2.5">
          {projects.map((proj) => {
            const liveUrl = normalizeUrl(proj.liveUrl, "website");
            const gitUrl = normalizeUrl(proj.githubUrl, "github");
            return (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <div>
                    <span className="font-bold text-[11.4px] text-black">{proj.name}</span>
                    {proj.techStack && <span className="text-[10.5px] text-slate-700"> | {proj.techStack}</span>}
                  </div>
                  <div className="flex gap-3 text-[10.2px] font-medium">
                    {gitUrl && (
                      <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
                        GitHub
                      </a>
                    )}
                    {liveUrl && (
                      <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: secondaryColor }}>
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
                {proj.description && (
                  <p className="text-[10.6px] text-slate-900 mt-0.5 leading-snug">{proj.description}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Education" />
        <div className="space-y-2">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline gap-2 break-inside-avoid">
              <div>
                <div className="font-bold text-[11.2px] text-black">
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
                </div>
                <div className="text-[10.6px] text-slate-800">
                  {[edu.institution, edu.grade].filter(Boolean).join(" | ")}
                </div>
              </div>
              <span className="text-[10.5px] text-slate-700 whitespace-nowrap">
                {formatRange(edu.startDate, edu.endDate, false)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Certifications" />
        <ul className="space-y-1 text-[10.6px] text-slate-900">
          {certifications.map((cert) => {
            const certUrl = normalizeUrl(cert.url, "website");
            return (
              <li key={cert.id} className="flex justify-between gap-2">
                <span>
                  {certUrl ? (
                    <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline" style={{ color: secondaryColor }}>
                      {cert.name}
                    </a>
                  ) : (
                    <strong>{cert.name}</strong>
                  )}
                  {cert.issuer && <span> — {cert.issuer}</span>}
                </span>
                {cert.date && <span className="text-slate-700 whitespace-nowrap">{cert.date}</span>}
              </li>
            );
          })}
        </ul>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Achievements" />
        <ul className="list-disc pl-4 space-y-0.5 text-[10.6px] text-slate-900">
          {achievements.map((raw, i) => {
            const ach = normalizeAchievement(raw);
            return (
              <li key={i}>
                <strong>{ach.title}</strong>
                {ach.description ? ` — ${ach.description}` : ""}
              </li>
            );
          })}
        </ul>
      </section>
    ),
    languages: languages.length > 0 && (
      <section key="languages" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Languages" />
        <p className="text-[10.6px] text-slate-900">
          {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(", ")}
        </p>
      </section>
    ),
    hobbies: hobbies.length > 0 && (
      <section key="hobbies" className="mb-3.5 break-inside-avoid">
        <SectionHead title="Interests" />
        <p className="text-[10.6px] text-slate-900">{hobbies.join(", ")}</p>
      </section>
    ),
    custom: customSections.map((sec) => (
      <section key={sec.id} className="mb-3.5 break-inside-avoid">
        <SectionHead title={sec.title || "Additional Section"} />
        <p className="text-[10.6px] text-slate-900 whitespace-pre-line leading-snug">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className={`w-full bg-white text-black ${paddingCls} leading-snug`}
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* ATS Clean Header with Real Clickable Hyperlinks */}
      <header className="border-b-2 pb-3 mb-4 text-center" style={{ borderColor: themeColor }}>
        <h1 className="text-[24px] font-bold tracking-tight uppercase" style={{ color: themeColor }}>
          {personalInfo.fullName || "YOUR FULL NAME"}
        </h1>
        {personalInfo.jobTitle && (
          <p className="text-[12.5px] font-semibold mt-0.5 text-slate-700">
            {personalInfo.jobTitle}
          </p>
        )}
        {contactParts.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[10.4px] text-slate-800 mt-1.5">
            {contactParts.map((part, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-slate-400">|</span>}
                {part}
              </React.Fragment>
            ))}
          </div>
        )}
      </header>

      {ordered.map((key) => blocks[key] || null)}
    </div>
  );
}
