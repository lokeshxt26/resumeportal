import React from "react";
import { extractResumeFields } from "./resumeHelpers";
import {
  buildContactEntries,
  ContactLink,
  formatRange,
  renderBullets,
  skillPercent,
  ProjectLinks,
  CertLink,
  normalizeAchievement,
  getOrderedSectionKeys
} from "./templateShared";
import { hexToRgba } from "../../utils/helpers";

/**
 * Bold editorial creative designer layout with asymmetric top header block,
 * numbered section headings, clean two-column grid, and color accents.
 */
export default function CreativeDesignerTemplate({
  data,
  themeColor = "#1e3a5f",
  secondaryColor = "#e05a47",
  fontFamily = "'Poppins', 'Inter', sans-serif",
  fontSize = 12,
  pageCount = 1,
  showPhoto = true,
  sectionOrder
}) {
  const {
    personalInfo, shouldShowPhoto, careerObjective, summary, experiences,
    education, allSkillNames, projects, certifications, languages,
    achievements, hobbies, customSections, links
  } = extractResumeFields(data, { showPhoto, sectionOrder });

  const contactEntries = buildContactEntries(personalInfo, links);
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const mainOrder = getOrderedSectionKeys(sectionOrder, [
    "summary", "experience", "projects", "education", "certifications", "achievements", "custom"
  ]);

  let numCounter = 1;
  const SectionLabel = ({ title }) => {
    const num = String(numCounter++).padStart(2, "0");
    return (
      <div className="flex items-baseline gap-2.5 mb-2.5 border-b pb-1" style={{ borderColor: hexToRgba(themeColor, 0.2) }}>
        <span className="text-[11px] font-bold font-mono" style={{ color: secondaryColor }}>{num}</span>
        <h2 className="text-[12.5px] font-bold uppercase tracking-[0.12em]" style={{ color: themeColor }}>
          {title}
        </h2>
      </div>
    );
  };

  const mainBlocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <SectionLabel title="About" />
        <div className="space-y-1.5 text-[10.8px] text-slate-700 leading-relaxed">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <SectionLabel title="Experience" />
        <div className="space-y-3">
          {experiences.map((exp) => {
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-bold text-[11.8px] text-slate-900">{exp.role || "Role"}</div>
                  <span
                    className="text-[9.8px] font-semibold px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: hexToRgba(secondaryColor, 0.12), color: secondaryColor }}
                  >
                    {formatRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                <div className="text-[10.6px] font-medium" style={{ color: themeColor }}>
                  {[exp.company, exp.location].filter(Boolean).join(" · ")}
                </div>
                {bullets.length > 0 && (
                  <ul className="mt-1 space-y-0.5 list-disc pl-4 text-[10.4px] text-slate-600 leading-snug">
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
        <SectionLabel title="Featured Projects" />
        <div className="grid grid-cols-1 gap-2.5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="p-3 rounded-md border-l-3 break-inside-avoid"
              style={{ backgroundColor: hexToRgba(themeColor, 0.03), borderLeft: `3px solid ${secondaryColor}` }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.4px] text-slate-900">{proj.name}</span>
                <ProjectLinks project={proj} linkColor={secondaryColor} />
              </div>
              {proj.techStack && <div className="text-[9.8px] font-semibold mt-0.5" style={{ color: themeColor }}>{proj.techStack}</div>}
              {proj.description && <p className="text-[10.4px] text-slate-600 mt-1 leading-snug">{proj.description}</p>}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <SectionLabel title="Education" />
        <div className="space-y-2.5">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline gap-2 break-inside-avoid">
              <div>
                <div className="font-bold text-[11.4px] text-slate-900">
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
                </div>
                <div className="text-[10.4px] text-slate-600">
                  {[edu.institution, edu.grade].filter(Boolean).join(" · ")}
                </div>
              </div>
              <span className="text-[10px] font-medium whitespace-nowrap text-slate-500">
                {formatRange(edu.startDate, edu.endDate, false)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <SectionLabel title="Certifications" />
        <div className="space-y-1 text-[10.5px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={secondaryColor} />
                {cert.issuer && <span className="font-normal text-slate-600"> · {cert.issuer}</span>}
              </span>
              {cert.date && <span className="text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid">
        <SectionLabel title="Recognition" />
        <ul className="space-y-1 list-disc pl-4 text-[10.4px] text-slate-700">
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
    custom: customSections.map((sec) => (
      <section key={sec.id} className="break-inside-avoid">
        <SectionLabel title={sec.title || "Additional"} />
        <p className="text-[10.4px] text-slate-700 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex flex-col"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Duotone Asymmetric Header */}
      <header className="flex text-white">
        <div className="flex-1 px-8 py-7" style={{ backgroundColor: themeColor }}>
          <h1 className="text-[28px] font-bold tracking-tight leading-tight">
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[12.5px] font-medium mt-1 opacity-90 tracking-wide">
              {personalInfo.jobTitle}
            </p>
          )}
        </div>
        <div
          className="w-[34%] shrink-0 px-6 py-6 flex flex-col justify-center items-center"
          style={{ backgroundColor: secondaryColor }}
        >
          {shouldShowPhoto ? (
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName || "Profile"}
              className="w-24 h-24 rounded-lg object-cover border-2 border-white shadow-sm"
            />
          ) : (
            <div className="text-center text-white/95 text-[10px] font-mono uppercase tracking-[0.2em]">
              Portfolio CV
            </div>
          )}
        </div>
      </header>

      {/* Two-column Body */}
      <div className="flex flex-1">
        <main className="flex-1 px-8 py-7 space-y-5">
          {mainOrder.map((key) => mainBlocks[key] || null)}
        </main>

        <aside
          className="w-[34%] shrink-0 px-6 py-7 space-y-6 border-l border-slate-200"
          style={{ backgroundColor: hexToRgba(themeColor, 0.03) }}
        >
          {contactEntries.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2.5" style={{ color: secondaryColor }}>
                Connect
              </h3>
              <div className="space-y-2 text-[10.2px] text-slate-700">
                {contactEntries.map((entry) => (
                  <ContactLink
                    key={entry.key}
                    entry={entry}
                    iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5"
                    textClassName="leading-snug break-all"
                  />
                ))}
              </div>
            </section>
          )}

          {allSkillNames.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2.5" style={{ color: secondaryColor }}>
                Capabilities
              </h3>
              <div className="space-y-2">
                {allSkillNames.map((sk, idx) => (
                  <div key={idx}>
                    <div className="text-[10.2px] font-medium text-slate-800 mb-0.5">{sk}</div>
                    <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${skillPercent(idx, allSkillNames.length)}%`,
                          backgroundColor: themeColor
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2" style={{ color: secondaryColor }}>
                Languages
              </h3>
              <ul className="space-y-1 text-[10.4px] text-slate-700">
                {languages.map((l, i) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span className="font-medium">{l.name}</span>
                    {l.level && <span className="text-slate-500 text-[9.5px]">{l.level}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hobbies.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2" style={{ color: secondaryColor }}>
                Interests
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {hobbies.map((h, i) => (
                  <span
                    key={i}
                    className="text-[9.8px] px-2 py-0.5 rounded font-medium"
                    style={{ backgroundColor: hexToRgba(themeColor, 0.08), color: themeColor }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
