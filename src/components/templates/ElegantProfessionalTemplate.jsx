import React from "react";
import { extractResumeFields } from "./resumeHelpers";
import {
  buildContactEntries,
  ContactLink,
  formatRange,
  renderBullets,
  ProjectLinks,
  CertLink,
  normalizeAchievement,
  getOrderedSectionKeys
} from "./templateShared";

/**
 * Editorial, balanced single-column resume with refined typography, centered header,
 * hairline dividers, and minimal decorative ornament.
 */
export default function ElegantProfessionalTemplate({
  data,
  themeColor = "#1e293b",
  secondaryColor = "#8c6d46",
  fontFamily = "'Merriweather', Georgia, serif",
  fontSize = 11.8,
  pageCount = 1,
  showPhoto = true,
  sectionOrder
}) {
  const {
    personalInfo, shouldShowPhoto, careerObjective, summary, experiences,
    education, technicalSkills, softSkills, skills, projects,
    certifications, languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data, { showPhoto, sectionOrder });

  const contactEntries = buildContactEntries(personalInfo, links);
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const ordered = getOrderedSectionKeys(sectionOrder, [
    "summary", "experience", "education", "projects", "skills", "certifications", "achievements", "languages", "hobbies", "custom"
  ]);

  const SectionHead = ({ title }) => (
    <div className="flex items-center gap-3 mb-2.5">
      <h2
        className="text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap"
        style={{ color: secondaryColor, fontFamily: "'Inter', sans-serif" }}
      >
        {title}
      </h2>
      <div className="h-px flex-1 bg-slate-300" />
    </div>
  );

  const blocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <SectionHead title="Profile" />
        <div className="space-y-1.5 text-[10.8px] text-slate-700 leading-relaxed text-center max-w-[92%] mx-auto italic">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <SectionHead title="Experience" />
        <div className="space-y-3.5">
          {experiences.map((exp) => {
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-bold text-[12px]" style={{ color: themeColor }}>{exp.role || "Role"}</div>
                  {range && (
                    <span className="text-[10px] italic text-slate-500 whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {range}
                    </span>
                  )}
                </div>
                <div className="text-[10.5px] font-medium" style={{ color: secondaryColor, fontFamily: "'Inter', sans-serif" }}>
                  {[exp.company, exp.location].filter(Boolean).join(" — ")}
                </div>
                {bullets.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-[10.4px] text-slate-700 list-disc pl-4 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <SectionHead title="Education" />
        <div className="space-y-2.5">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline gap-2 break-inside-avoid">
              <div>
                <div className="font-bold text-[11.5px]" style={{ color: themeColor }}>
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(", ")}
                </div>
                <div className="text-[10.5px] text-slate-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {[edu.institution, edu.grade].filter(Boolean).join(" · ")}
                </div>
              </div>
              <span className="text-[10px] italic text-slate-500 whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                {formatRange(edu.startDate, edu.endDate, false)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="break-inside-avoid">
        <SectionHead title="Selected Projects" />
        <div className="space-y-2.5" style={{ fontFamily: "'Inter', sans-serif" }}>
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.4px]" style={{ color: themeColor }}>{proj.name}</span>
                <ProjectLinks project={proj} linkColor={secondaryColor} />
              </div>
              {proj.techStack && <div className="text-[10px] text-slate-500">{proj.techStack}</div>}
              {proj.description && <p className="text-[10.4px] text-slate-700 leading-snug mt-0.5">{proj.description}</p>}
            </div>
          ))}
        </div>
      </section>
    ),
    skills: (technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0) && (
      <section key="skills" className="break-inside-avoid">
        <SectionHead title="Core Competencies" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-[10.5px] text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
          {technicalSkills.length > 0 && (
            <div><strong style={{ color: themeColor }}>Technical: </strong>{technicalSkills.join(", ")}</div>
          )}
          {softSkills.length > 0 && (
            <div><strong style={{ color: themeColor }}>Leadership & Core: </strong>{softSkills.join(", ")}</div>
          )}
          {skills.map((grp) => (
            <div key={grp.id || grp.category}>
              <strong style={{ color: themeColor }}>{grp.category}: </strong>{(grp.items || []).join(", ")}
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <SectionHead title="Certifications" />
        <div className="space-y-1 text-[10.5px]" style={{ fontFamily: "'Inter', sans-serif" }}>
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold" style={{ color: themeColor }}>
                <CertLink cert={cert} linkColor={secondaryColor} />
                {cert.issuer && <span className="font-normal text-slate-600"> — {cert.issuer}</span>}
              </span>
              {cert.date && <span className="text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid">
        <SectionHead title="Honors & Achievements" />
        <ul className="space-y-1 list-disc pl-4 text-[10.5px] text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
          {achievements.map((raw, i) => {
            const ach = normalizeAchievement(raw);
            return (
              <li key={i}>
                <strong style={{ color: themeColor }}>{ach.title}</strong>
                {ach.description ? ` — ${ach.description}` : ""}
              </li>
            );
          })}
        </ul>
      </section>
    ),
    languages: languages.length > 0 && (
      <section key="languages" className="break-inside-avoid">
        <SectionHead title="Languages" />
        <div className="text-[10.5px] text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
          {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join("   ·   ")}
        </div>
      </section>
    ),
    hobbies: hobbies.length > 0 && (
      <section key="hobbies" className="break-inside-avoid">
        <SectionHead title="Interests" />
        <div className="text-[10.5px] text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
          {hobbies.join("   ·   ")}
        </div>
      </section>
    ),
    custom: customSections.map((sec) => (
      <section key={sec.id} className="break-inside-avoid">
        <SectionHead title={sec.title || "Additional Section"} />
        <p className="text-[10.5px] text-slate-700 whitespace-pre-line leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          {sec.content}
        </p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 px-12 py-10 space-y-5"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Centered Editorial Header */}
      <header className="text-center pb-4 border-b border-slate-300 space-y-2">
        {shouldShowPhoto && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName || "Profile"}
            className="w-20 h-20 rounded-full object-cover mx-auto border p-0.5 mb-2"
            style={{ borderColor: secondaryColor }}
          />
        )}
        <h1 className="text-[29px] font-bold tracking-wide leading-tight" style={{ color: themeColor }}>
          {personalInfo.fullName || "Your Full Name"}
        </h1>
        {personalInfo.jobTitle && (
          <p
            className="text-[11.5px] uppercase tracking-[0.26em] font-semibold"
            style={{ color: secondaryColor, fontFamily: "'Inter', sans-serif" }}
          >
            {personalInfo.jobTitle}
          </p>
        )}
        {contactEntries.length > 0 && (
          <div
            className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-2 text-[10px] text-slate-600"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {contactEntries.map((entry) => (
              <ContactLink
                key={entry.key}
                entry={entry}
                iconClassName="w-3 h-3 shrink-0"
                className="items-center gap-1"
                textClassName="break-all"
              />
            ))}
          </div>
        )}
      </header>

      <div className="space-y-4.5">
        {ordered.map((key) => blocks[key] || null)}
      </div>
    </div>
  );
}
