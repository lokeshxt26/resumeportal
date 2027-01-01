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
 * Sophisticated executive leadership layout: top accent bar, serif display name,
 * crisp executive summary callout, two-column core competencies matrix,
 * and structured date-aligned leadership history.
 */
export default function PremiumExecutiveTemplate({
  data,
  themeColor = "#1c2b3a",
  secondaryColor = "#a88346",
  fontFamily = "'Inter', sans-serif",
  fontSize = 12,
  pageCount = 1,
  showPhoto = true,
  sectionOrder
}) {
  const {
    personalInfo, shouldShowPhoto, careerObjective, summary, experiences,
    education, technicalSkills, softSkills, skills, allSkillNames, projects,
    certifications, languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data, { showPhoto, sectionOrder });

  const contactEntries = buildContactEntries(personalInfo, links);
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const ordered = getOrderedSectionKeys(sectionOrder, [
    "summary", "skills", "experience", "projects", "education", "certifications", "achievements", "languages", "hobbies", "custom"
  ]);

  const SectionHead = ({ title }) => (
    <div className="mb-2.5 pb-1 border-b" style={{ borderColor: themeColor }}>
      <h2 className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: themeColor }}>
        {title}
      </h2>
    </div>
  );

  const blocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <div
          className="px-5 py-3.5 border-l-4 space-y-1.5 text-[10.9px] text-slate-700 leading-relaxed"
          style={{ backgroundColor: hexToRgba(themeColor, 0.03), borderColor: secondaryColor }}
        >
          <div className="text-[9.5px] font-bold uppercase tracking-[0.2em]" style={{ color: secondaryColor }}>
            Executive Profile
          </div>
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    skills: allSkillNames.length > 0 && (
      <section key="skills" className="break-inside-avoid">
        <SectionHead title="Core Competencies" />
        <div className="grid grid-cols-3 gap-x-4 gap-y-1.5 text-[10.4px] text-slate-800">
          {allSkillNames.map((sk, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-xs shrink-0" style={{ backgroundColor: secondaryColor }} />
              <span className="truncate font-medium">{sk}</span>
            </div>
          ))}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <SectionHead title="Leadership & Experience" />
        <div className="space-y-4">
          {experiences.map((exp) => {
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-3">
                  <div>
                    <span className="font-bold text-[12px]" style={{ color: themeColor }}>{exp.role || "Role"}</span>
                    {exp.company && (
                      <span className="text-[11px] font-medium ml-2" style={{ color: secondaryColor }}>
                        | {exp.company}
                      </span>
                    )}
                  </div>
                  <span className="text-[10.2px] font-semibold text-slate-600 whitespace-nowrap">
                    {formatRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                {exp.location && <div className="text-[10px] text-slate-500 mt-0.5">{exp.location}</div>}
                {bullets.length > 0 && (
                  <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[10.5px] text-slate-700 leading-snug">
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
      <section key="projects" className="break-inside-avoid">
        <SectionHead title="Key Initiatives & Projects" />
        <div className="space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.4px]" style={{ color: themeColor }}>{proj.name}</span>
                <ProjectLinks project={proj} linkColor={secondaryColor} />
              </div>
              {proj.techStack && <div className="text-[10px] text-slate-500">{proj.techStack}</div>}
              {proj.description && <p className="text-[10.5px] text-slate-700 mt-0.5 leading-snug">{proj.description}</p>}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <SectionHead title="Education" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {education.map((edu) => (
            <div key={edu.id} className="break-inside-avoid">
              <div className="font-bold text-[11.2px]" style={{ color: themeColor }}>
                {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
              </div>
              <div className="text-[10.4px] text-slate-600">{edu.institution}</div>
              <div className="text-[10px] font-medium mt-0.5" style={{ color: secondaryColor }}>
                {[formatRange(edu.startDate, edu.endDate, false), edu.grade].filter(Boolean).join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <SectionHead title="Credentials & Certifications" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.4px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="border-l-2 pl-2.5" style={{ borderColor: secondaryColor }}>
              <div className="font-semibold" style={{ color: themeColor }}>
                <CertLink cert={cert} linkColor={secondaryColor} />
              </div>
              <div className="text-slate-600 text-[9.8px]">{[cert.issuer, cert.date].filter(Boolean).join(" · ")}</div>
            </div>
          ))}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid">
        <SectionHead title="Board Honors & Achievements" />
        <ul className="space-y-1 list-disc pl-4 text-[10.5px] text-slate-700">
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
        <div className="text-[10.5px] text-slate-700">
          {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(" · ")}
        </div>
      </section>
    ),
    hobbies: hobbies.length > 0 && (
      <section key="hobbies" className="break-inside-avoid">
        <SectionHead title="Interests" />
        <div className="text-[10.5px] text-slate-700">{hobbies.join(" · ")}</div>
      </section>
    ),
    custom: customSections.map((sec) => (
      <section key={sec.id} className="break-inside-avoid">
        <SectionHead title={sec.title || "Additional Section"} />
        <p className="text-[10.5px] text-slate-700 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex flex-col"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Top Executive Accent Bar */}
      <div className="h-2.5 w-full flex">
        <div className="flex-1" style={{ backgroundColor: themeColor }} />
        <div className="w-28" style={{ backgroundColor: secondaryColor }} />
      </div>

      <div className="px-10 py-8 space-y-5 flex-1">
        {/* Executive Header */}
        <header className="flex items-start justify-between gap-6 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-5">
            {shouldShowPhoto && (
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName || "Profile"}
                className="w-20 h-20 rounded-sm object-cover border shrink-0"
                style={{ borderColor: secondaryColor }}
              />
            )}
            <div>
              <h1
                className="text-[30px] font-bold tracking-tight leading-tight"
                style={{ color: themeColor, fontFamily: "'Merriweather', Georgia, serif" }}
              >
                {personalInfo.fullName || "Your Full Name"}
              </h1>
              {personalInfo.jobTitle && (
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] mt-1" style={{ color: secondaryColor }}>
                  {personalInfo.jobTitle}
                </p>
              )}
            </div>
          </div>

          {contactEntries.length > 0 && (
            <div className="text-right space-y-1 text-[10px] text-slate-600 shrink-0 max-w-[230px]">
              {contactEntries.map((entry) => (
                <ContactLink
                  key={entry.key}
                  entry={entry}
                  className="justify-end items-center gap-1.5"
                  iconClassName="w-3 h-3 shrink-0"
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
    </div>
  );
}
