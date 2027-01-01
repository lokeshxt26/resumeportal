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
import { hexToRgba } from "../../utils/helpers";

/**
 * Tailored for students, graduates, and freshers:
 * Highlights Career Objective, Education, Technical Skills, Academic Projects, and Certifications first.
 */
export default function StudentFresherTemplate({
  data,
  themeColor = "#0f4c5c",
  secondaryColor = "#2a9d8f",
  fontFamily = "'Inter', sans-serif",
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
    "summary", "education", "skills", "projects", "certifications", "experience", "achievements", "languages", "hobbies", "custom"
  ]);

  const SectionHead = ({ title }) => (
    <h2
      className="text-[11.2px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-xs mb-2.5"
      style={{ backgroundColor: hexToRgba(themeColor, 0.08), color: themeColor, borderLeft: `3px solid ${secondaryColor}` }}
    >
      {title}
    </h2>
  );

  const blocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <SectionHead title="Career Objective" />
        <div className="space-y-1 text-[10.8px] text-slate-700 leading-relaxed px-1">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <SectionHead title="Education" />
        <div className="space-y-2 px-1">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-start gap-3 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0">
              <div>
                <div className="font-bold text-[11.4px] text-slate-900">
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
                </div>
                <div className="text-[10.6px] text-slate-600">{edu.institution}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10.2px] font-semibold" style={{ color: themeColor }}>
                  {formatRange(edu.startDate, edu.endDate, false)}
                </div>
                {edu.grade && <div className="text-[10px] font-medium text-slate-600">{edu.grade}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: (technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0) && (
      <section key="skills" className="break-inside-avoid">
        <SectionHead title="Skills & Tools" />
        <div className="space-y-2 px-1">
          {technicalSkills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="text-[10.2px] font-bold text-slate-700 mr-1">Technical:</span>
              {technicalSkills.map((sk, i) => (
                <span
                  key={i}
                  className="text-[10px] font-medium px-2 py-0.5 rounded"
                  style={{ backgroundColor: hexToRgba(secondaryColor, 0.14), color: themeColor }}
                >
                  {sk}
                </span>
              ))}
            </div>
          )}
          {skills.map((grp) => (
            <div key={grp.id || grp.category} className="text-[10.5px] text-slate-700">
              <strong className="text-slate-900">{grp.category}: </strong>{(grp.items || []).join(", ")}
            </div>
          ))}
          {softSkills.length > 0 && (
            <div className="text-[10.5px] text-slate-700">
              <strong className="text-slate-900">Soft Skills: </strong>{softSkills.join(" · ")}
            </div>
          )}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="break-inside-avoid">
        <SectionHead title="Academic & Personal Projects" />
        <div className="space-y-2.5 px-1">
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-bold text-[11.4px] text-slate-900">{proj.name}</span>
                  {proj.techStack && (
                    <span className="text-[10px] font-medium ml-2" style={{ color: secondaryColor }}>
                      [{proj.techStack}]
                    </span>
                  )}
                </div>
                <ProjectLinks project={proj} linkColor={themeColor} />
              </div>
              {proj.description && (
                <p className="text-[10.5px] text-slate-700 mt-0.5 leading-snug">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <SectionHead title="Certifications & Courses" />
        <div className="space-y-1 px-1 text-[10.6px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={secondaryColor} />
                {cert.issuer && <span className="font-normal text-slate-600"> — {cert.issuer}</span>}
              </span>
              {cert.date && <span className="text-[10px] text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <SectionHead title="Internships & Experience" />
        <div className="space-y-2.5 px-1">
          {experiences.map((exp) => {
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-[11.4px] text-slate-900">{exp.role}</span>
                  <span className="text-[10px] font-semibold" style={{ color: themeColor }}>
                    {formatRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                <div className="text-[10.4px] text-slate-600">{[exp.company, exp.location].filter(Boolean).join(" · ")}</div>
                {bullets.length > 0 && (
                  <ul className="mt-1 space-y-0.5 list-disc pl-4 text-[10.4px] text-slate-700 leading-snug">
                    {bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid">
        <SectionHead title="Achievements & Activities" />
        <ul className="space-y-1 list-disc pl-5 text-[10.5px] text-slate-700">
          {achievements.map((raw, i) => {
            const ach = normalizeAchievement(raw);
            return (
              <li key={i}>
                <strong className="text-slate-900">{ach.title}</strong>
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
        <div className="px-1 text-[10.5px] text-slate-700">
          {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(" · ")}
        </div>
      </section>
    ),
    hobbies: hobbies.length > 0 && (
      <section key="hobbies" className="break-inside-avoid">
        <SectionHead title="Interests & Hobbies" />
        <div className="px-1 text-[10.5px] text-slate-700">{hobbies.join(" · ")}</div>
      </section>
    ),
    custom: customSections.map((sec) => (
      <section key={sec.id} className="break-inside-avoid">
        <SectionHead title={sec.title || "Additional Section"} />
        <p className="px-1 text-[10.5px] text-slate-700 whitespace-pre-line leading-snug">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 px-9 py-7 space-y-4"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Clean Student Header */}
      <header className="pb-4 border-b-2 flex items-center gap-5" style={{ borderColor: themeColor }}>
        {shouldShowPhoto && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName || "Profile"}
            className="w-20 h-20 rounded-md object-cover border-2 shrink-0"
            style={{ borderColor: secondaryColor }}
          />
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-[26px] font-bold tracking-tight leading-tight" style={{ color: themeColor }}>
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[12.5px] font-semibold mt-0.5" style={{ color: secondaryColor }}>
              {personalInfo.jobTitle}
            </p>
          )}
          {contactEntries.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10.2px] text-slate-700">
              {contactEntries.map((entry) => (
                <ContactLink
                  key={entry.key}
                  entry={entry}
                  iconClassName="w-3 h-3 shrink-0"
                  className="items-center gap-1.5"
                  textClassName="break-all"
                />
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="space-y-3.5">
        {ordered.map((key) => blocks[key] || null)}
      </div>
    </div>
  );
}
