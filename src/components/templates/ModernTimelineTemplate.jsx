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
 * Clean single-column chronological timeline resume with milestone nodes,
 * crisp contact links row, and structured skills summary.
 */
export default function ModernTimelineTemplate({
  data,
  themeColor = "#1e40af",
  secondaryColor = "#3b82f6",
  fontFamily = "'Inter', sans-serif",
  fontSize = 12.2,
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

  const TimelineSection = ({ title, children }) => (
    <section className="relative pl-6 pb-5 border-l-2 break-inside-avoid" style={{ borderColor: hexToRgba(secondaryColor, 0.35) }}>
      <span
        className="w-3 h-3 rounded-full absolute -left-[7px] top-1 border-2 border-white"
        style={{ backgroundColor: themeColor }}
      />
      <h2
        className="text-[11.5px] font-bold uppercase tracking-[0.14em] mb-2.5"
        style={{ color: themeColor }}
      >
        {title}
      </h2>
      {children}
    </section>
  );

  const blocks = {
    summary: (careerObjective || summary) && (
      <TimelineSection key="summary" title="Profile Summary">
        <div className="space-y-1.5 text-[11px] text-slate-700 leading-relaxed">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </TimelineSection>
    ),
    experience: experiences.length > 0 && (
      <TimelineSection key="experience" title="Work Experience">
        <div className="space-y-3.5">
          {experiences.map((exp) => {
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="grid grid-cols-12 gap-3 break-inside-avoid">
                <div className="col-span-3 text-[10.2px] font-semibold pt-0.5" style={{ color: secondaryColor }}>
                  {range}
                </div>
                <div className="col-span-9">
                  <div className="font-bold text-[12px] text-slate-900">{exp.role || "Role"}</div>
                  <div className="text-[10.8px] font-medium text-slate-600">
                    {[exp.company, exp.location].filter(Boolean).join(" · ")}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-1 space-y-0.5 text-[10.6px] text-slate-700 list-disc pl-4 leading-snug">
                      {bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </TimelineSection>
    ),
    education: education.length > 0 && (
      <TimelineSection key="education" title="Education">
        <div className="space-y-2.5">
          {education.map((edu) => (
            <div key={edu.id} className="grid grid-cols-12 gap-3 break-inside-avoid">
              <div className="col-span-3 text-[10.2px] font-semibold pt-0.5" style={{ color: secondaryColor }}>
                {formatRange(edu.startDate, edu.endDate, false)}
              </div>
              <div className="col-span-9">
                <div className="font-bold text-[11.8px] text-slate-900">
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
                </div>
                <div className="text-[10.6px] text-slate-600">
                  {[edu.institution, edu.grade].filter(Boolean).join(" · ")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </TimelineSection>
    ),
    projects: projects.length > 0 && (
      <TimelineSection key="projects" title="Projects">
        <div className="space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.8px] text-slate-900">{proj.name}</span>
                <ProjectLinks project={proj} linkColor={themeColor} />
              </div>
              {proj.techStack && (
                <div className="text-[10px] font-medium" style={{ color: secondaryColor }}>{proj.techStack}</div>
              )}
              {proj.description && <p className="text-[10.6px] text-slate-700 mt-0.5 leading-snug">{proj.description}</p>}
            </div>
          ))}
        </div>
      </TimelineSection>
    ),
    skills: (technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0) && (
      <TimelineSection key="skills" title="Skills">
        <div className="space-y-1.5 text-[10.8px] text-slate-700">
          {technicalSkills.length > 0 && (
            <div><strong className="text-slate-900">Technical: </strong>{technicalSkills.join(", ")}</div>
          )}
          {skills.map((grp) => (
            <div key={grp.id || grp.category}>
              <strong className="text-slate-900">{grp.category}: </strong>{(grp.items || []).join(", ")}
            </div>
          ))}
          {softSkills.length > 0 && (
            <div><strong className="text-slate-900">Core Strengths: </strong>{softSkills.join(", ")}</div>
          )}
        </div>
      </TimelineSection>
    ),
    certifications: certifications.length > 0 && (
      <TimelineSection key="certifications" title="Certifications">
        <div className="space-y-1 text-[10.8px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={themeColor} />
                {cert.issuer && <span className="font-normal text-slate-600"> — {cert.issuer}</span>}
              </span>
              {cert.date && <span className="text-[10px] text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </TimelineSection>
    ),
    achievements: achievements.length > 0 && (
      <TimelineSection key="achievements" title="Achievements">
        <ul className="space-y-1 list-disc pl-4 text-[10.8px] text-slate-700">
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
      </TimelineSection>
    ),
    languages: languages.length > 0 && (
      <TimelineSection key="languages" title="Languages">
        <div className="text-[10.8px] text-slate-700">
          {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(" · ")}
        </div>
      </TimelineSection>
    ),
    hobbies: hobbies.length > 0 && (
      <TimelineSection key="hobbies" title="Interests & Hobbies">
        <div className="text-[10.8px] text-slate-700">{hobbies.join(" · ")}</div>
      </TimelineSection>
    ),
    custom: customSections.map((sec) => (
      <TimelineSection key={sec.id} title={sec.title || "Additional Section"}>
        <p className="text-[10.8px] text-slate-700 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </TimelineSection>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 px-10 py-9"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Top Header */}
      <header className="pb-5 mb-6 border-b-2 flex items-center gap-6" style={{ borderColor: themeColor }}>
        {shouldShowPhoto && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName || "Profile"}
            className="w-20 h-20 rounded-full object-cover border-2 shrink-0"
            style={{ borderColor: themeColor }}
          />
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-[28px] font-extrabold tracking-tight leading-tight" style={{ color: themeColor }}>
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[13px] font-medium text-slate-600 mt-0.5">{personalInfo.jobTitle}</p>
          )}
          {contactEntries.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-[10.4px] text-slate-700">
              {contactEntries.map((entry) => (
                <ContactLink
                  key={entry.key}
                  entry={entry}
                  iconClassName="w-3 h-3 shrink-0 mt-0.5"
                  className="items-center gap-1.5"
                  textClassName="break-all"
                />
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Timeline Spine Body */}
      <div className="pl-2">
        {ordered.map((key) => blocks[key] || null)}
      </div>
    </div>
  );
}
