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

/**
 * Inspired by Reference #6:
 * High-contrast black and white two-column design with a full-height black sidebar
 * intersected by a horizontal black name header band, rectangular portrait photo,
 * slider-dot proficiency meters, and clean date-column timeline entries.
 */
export default function BlackMinimalExecutiveTemplate({
  data,
  themeColor = "#161616",
  secondaryColor = "#525252",
  fontFamily = "'Inter', sans-serif",
  fontSize = 12,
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
  const flatCategorySkills = skills.flatMap((g) => (Array.isArray(g.items) ? g.items : []));
  const sidebarSkills = softSkills.length > 0 ? softSkills : technicalSkills.slice(0, 6);
  const softwareSkills = technicalSkills.length > 0
    ? (softSkills.length > 0 ? [...technicalSkills, ...flatCategorySkills] : [...technicalSkills.slice(6), ...flatCategorySkills])
    : flatCategorySkills;
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const mainOrder = getOrderedSectionKeys(sectionOrder, [
    "summary", "experience", "education", "projects", "skills", "certifications", "achievements", "custom"
  ]);

  const MainTitle = ({ children }) => (
    <h2
      className="inline-block text-[12px] font-extrabold uppercase tracking-[0.14em] pb-1 mb-3 border-b-2"
      style={{ color: themeColor, borderColor: themeColor }}
    >
      {children}
    </h2>
  );

  const SliderBar = ({ label, percent, dark = false }) => (
    <div>
      <div className={`text-[10.4px] font-medium mb-1 ${dark ? "text-white" : "text-slate-800"}`}>{label}</div>
      <div className="flex items-center gap-2">
        <div className={`flex-1 h-[2px] relative ${dark ? "bg-white/30" : "bg-slate-300"}`}>
          <div className="h-full" style={{ width: `${percent}%`, backgroundColor: dark ? "#ffffff" : themeColor }} />
          <span
            className="w-2 h-2 rounded-full absolute -top-[3px]"
            style={{
              left: `calc(${percent}% - 4px)`,
              backgroundColor: dark ? "#ffffff" : themeColor
            }}
          />
        </div>
        <span className={`text-[9.5px] font-mono w-7 text-right ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {percent}%
        </span>
      </div>
    </div>
  );

  const sectionBlocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <MainTitle>About Profile</MainTitle>
        <div className="space-y-1.5 text-[10.6px] text-slate-700 leading-relaxed">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <MainTitle>Work Experience</MainTitle>
        <div className="ml-1 pl-4 border-l border-slate-400 space-y-3.5">
          {experiences.map((exp) => {
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="grid grid-cols-12 gap-3 relative break-inside-avoid">
                <span
                  className="absolute -left-[20px] top-1.5 w-2 h-2 rounded-full"
                  style={{ backgroundColor: themeColor }}
                />
                <div className="col-span-4 text-[10.5px]">
                  <div className="font-bold uppercase text-slate-900">{exp.company}</div>
                  {range && <div className="text-slate-600 font-medium mt-0.5">{range}</div>}
                  {exp.location && <div className="text-slate-500 text-[9.5px]">{exp.location}</div>}
                </div>
                <div className="col-span-8">
                  <div className="font-bold text-[11px] uppercase text-slate-900">{exp.role}</div>
                  {bullets.length > 0 && (
                    <ul className="mt-1 space-y-0.5 text-[10.2px] text-slate-600 list-disc pl-3.5 leading-snug">
                      {bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <MainTitle>Education</MainTitle>
        <div className="ml-1 pl-4 border-l border-slate-400 space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="relative break-inside-avoid">
              <span
                className="absolute -left-[20px] top-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: themeColor }}
              />
              <div className="flex flex-wrap justify-between gap-2 text-[11px]">
                <span className="font-bold uppercase text-slate-900">{edu.institution}</span>
                <span className="font-semibold text-slate-700">{formatRange(edu.startDate, edu.endDate, false)}</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-2 text-[10.5px] text-slate-600 mt-0.5">
                <span className="font-medium text-slate-800">{[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}</span>
                {edu.grade && <span className="border-l border-slate-300 pl-2">{edu.grade}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="break-inside-avoid">
        <MainTitle>Projects</MainTitle>
        <div className="space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.2px] text-slate-900">{proj.name}</span>
                <ProjectLinks project={proj} linkColor={themeColor} />
              </div>
              {proj.techStack && <div className="text-[10px] font-medium text-slate-500">{proj.techStack}</div>}
              {proj.description && <p className="text-[10.4px] text-slate-600 leading-snug mt-0.5">{proj.description}</p>}
            </div>
          ))}
        </div>
      </section>
    ),
    skills: softwareSkills.length > 0 && (
      <section key="skills" className="break-inside-avoid">
        <MainTitle>Technical Skills</MainTitle>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
          {softwareSkills.map((sk, idx) => (
            <SliderBar key={idx} label={sk} percent={skillPercent(idx, softwareSkills.length)} />
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <MainTitle>Certifications</MainTitle>
        <div className="space-y-1 text-[10.6px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={themeColor} />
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
        <MainTitle>Achievements</MainTitle>
        <ul className="space-y-1 text-[10.5px] text-slate-700 list-disc pl-4">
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
        <MainTitle>{sec.title || "Additional Section"}</MainTitle>
        <p className="text-[10.5px] text-slate-600 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-900 flex"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Left Black Margin Frame + Sidebar */}
      <div className="w-[33%] shrink-0 flex flex-col pt-5 pl-6">
        <aside
          className="flex-1 text-white flex flex-col"
          style={{ backgroundColor: themeColor }}
        >
          {/* Rectangular Photo at top */}
          {shouldShowPhoto && (
            <div className="w-full aspect-square bg-slate-800 overflow-hidden">
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName || "Profile"}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="px-5 py-6 space-y-5 flex-1">
            {contactEntries.length > 0 && (
              <section className="break-inside-avoid">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b border-white/25">
                  Contact
                </h3>
                <div className="space-y-2 text-[10.2px] text-slate-200">
                  {contactEntries.map((entry) => (
                    <ContactLink
                      key={entry.key}
                      entry={entry}
                      iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-300"
                      textClassName="leading-snug break-all"
                    />
                  ))}
                </div>
              </section>
            )}

            {sidebarSkills.length > 0 && (
              <section className="break-inside-avoid">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b border-white/25">
                  Skills
                </h3>
                <div className="space-y-2.5">
                  {sidebarSkills.map((sk, idx) => (
                    <SliderBar key={idx} label={sk} percent={skillPercent(idx, sidebarSkills.length)} dark />
                  ))}
                </div>
              </section>
            )}

            {hobbies.length > 0 && (
              <section className="break-inside-avoid">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b border-white/25">
                  Interests
                </h3>
                <ul className="space-y-1 text-[10.4px] text-slate-200 list-disc pl-4">
                  {hobbies.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </section>
            )}

            {languages.length > 0 && (
              <section className="break-inside-avoid">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b border-white/25">
                  Languages
                </h3>
                <ul className="space-y-1 text-[10.4px] text-slate-200 list-disc pl-4">
                  {languages.map((l, i) => (
                    <li key={i}>
                      {l.name}
                      {l.level ? <span className="text-slate-400"> ({l.level})</span> : ""}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </aside>
      </div>

      {/* Right Content Area with Black Name Band */}
      <main className="flex-1 flex flex-col pt-10 pb-8">
        <header
          className="text-white px-7 py-5"
          style={{ backgroundColor: themeColor }}
        >
          <h1 className="text-[26px] font-extrabold uppercase tracking-wider leading-tight">
            {personalInfo.fullName || "YOUR FULL NAME"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-slate-300 mt-1">
              {personalInfo.jobTitle}
            </p>
          )}
        </header>

        <div className="px-7 pt-6 space-y-5 flex-1">
          {mainOrder.map((key) => sectionBlocks[key] || null)}
        </div>
      </main>
    </div>
  );
}
