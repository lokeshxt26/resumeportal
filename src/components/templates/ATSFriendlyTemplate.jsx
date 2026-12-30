import React from "react";
import { cleanDisplayUrl, formatDate, normalizeUrl } from "../../utils/helpers";
import { extractResumeFields } from "./resumeHelpers";

/**
 * Pure single-column, high-parseability ATS-Friendly Resume Template.
 * Uses clean text hierarchy, standard section headings, selectable links, and zero multi-column traps.
 */
export default function ATSFriendlyTemplate({ data, themeColor, fontFamily, fontSize, pageCount = 1 }) {
  const {
    personalInfo, careerObjective, summary, experiences, education,
    technicalSkills, softSkills, skills, projects, certifications,
    languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data);

  const hasAnySkills = technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0;
  const paddingCls = pageCount === 1 ? "p-7 sm:p-8" : "p-8 sm:p-10";

  const contactItems = [
    personalInfo.location,
    personalInfo.phone,
    personalInfo.email,
    links.linkedinUrl ? `LinkedIn: ${cleanDisplayUrl(links.linkedinUrl)}` : "",
    links.githubUrl ? `GitHub: ${cleanDisplayUrl(links.githubUrl)}` : "",
    links.websiteUrl ? `Portfolio: ${cleanDisplayUrl(links.websiteUrl)}` : ""
  ].filter(Boolean);

  return (
    <div
      className={`w-full bg-white text-black ${paddingCls} leading-snug`}
      style={{ fontFamily, fontSize: `${Math.max(11, fontSize - 0.5)}px` }}
    >
      {/* ATS Clean Header */}
      <header className="border-b border-black pb-3 mb-4 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-black uppercase">
          {personalInfo.fullName || "YOUR FULL NAME"}
        </h1>
        {personalInfo.jobTitle && (
          <p className="text-sm font-semibold mt-0.5" style={{ color: themeColor }}>
            {personalInfo.jobTitle}
          </p>
        )}
        {contactItems.length > 0 && (
          <p className="text-xs text-slate-800 mt-1.5 break-words">
            {contactItems.join("  |  ")}
          </p>
        )}
      </header>

      {/* Career Objective */}
      {careerObjective && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Career Objective
          </h2>
          <p className="text-xs text-slate-900 leading-relaxed">{careerObjective}</p>
        </section>
      )}

      {/* Professional Summary */}
      {summary && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Professional Summary
          </h2>
          <p className="text-xs text-slate-900 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Technical & Soft Skills */}
      {hasAnySkills && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Skills
          </h2>
          <div className="space-y-1 text-xs text-slate-900">
            {technicalSkills.length > 0 && (
              <p>
                <span className="font-bold">Technical Skills: </span>
                {technicalSkills.join(", ")}
              </p>
            )}
            {softSkills.length > 0 && (
              <p>
                <span className="font-bold">Soft Skills: </span>
                {softSkills.join(", ")}
              </p>
            )}
            {skills.map((cat) => (
              <p key={cat.id}>
                {cat.category && <span className="font-bold">{cat.category}: </span>}
                {(cat.items || []).join(", ")}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Work Experience */}
      {experiences.length > 0 && (
        <section className="mb-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-2 text-black">
            Work Experience
          </h2>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <div className="text-sm font-bold text-black">
                    {exp.role}{exp.company ? ` — ${exp.company}` : ""}
                  </div>
                  <div className="text-xs text-slate-700 font-medium">
                    {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                  </div>
                </div>
                {exp.location && <div className="text-xs text-slate-600">{exp.location}</div>}
                {exp.description && (
                  <p className="text-xs text-slate-900 mt-1 whitespace-pre-line leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-2 text-black">
            Projects
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj) => {
              const liveUrl = normalizeUrl(proj.liveUrl, "website");
              const gitUrl = normalizeUrl(proj.githubUrl, "github");
              return (
                <div key={proj.id} className="break-inside-avoid">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs">
                    <div>
                      <span className="font-bold text-sm text-black">{proj.name}</span>
                      {proj.techStack && <span className="text-slate-700 ml-1.5">[{proj.techStack}]</span>}
                    </div>
                    <div className="flex gap-2">
                      {gitUrl && <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="underline text-slate-800">GitHub</a>}
                      {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="underline text-slate-800">Live Link</a>}
                    </div>
                  </div>
                  {proj.description && (
                    <p className="text-xs text-slate-900 mt-0.5 whitespace-pre-line leading-relaxed">{proj.description}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-2 text-black">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex flex-wrap justify-between items-baseline gap-2 break-inside-avoid text-xs">
                <div>
                  <span className="font-bold text-sm text-black">
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                  </span>
                  <div className="text-slate-800">{edu.institution}{edu.location ? `, ${edu.location}` : ""}</div>
                </div>
                <div className="text-right text-slate-700">
                  <div>{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</div>
                  {edu.grade && <div className="font-semibold">Grade: {edu.grade}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Certifications
          </h2>
          <ul className="list-disc pl-5 text-xs text-slate-900 space-y-1">
            {certifications.map((cert) => (
              <li key={cert.id}>
                <span className="font-semibold">{cert.name}</span>
                {(cert.issuer || cert.date) && ` — ${[cert.issuer, cert.date].filter(Boolean).join(", ")}`}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Achievements
          </h2>
          <ul className="list-disc pl-5 text-xs text-slate-900 space-y-1">
            {achievements.map((ach) => (
              <li key={ach.id}>
                <span className="font-semibold">{ach.title}</span>
                {(ach.issuer || ach.date) && ` (${[ach.issuer, ach.date].filter(Boolean).join(", ")})`}
                {ach.description && ` — ${ach.description}`}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Languages
          </h2>
          <p className="text-xs text-slate-900">
            {languages.map((l) => `${l.name} (${l.proficiency})`).join(" | ")}
          </p>
        </section>
      )}

      {/* Hobbies */}
      {hobbies.length > 0 && (
        <section className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            Hobbies & Interests
          </h2>
          <p className="text-xs text-slate-900">{hobbies.join(", ")}</p>
        </section>
      )}

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mb-3.5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 mb-1.5 text-black">
            {sec.title}
          </h2>
          <ul className="list-disc pl-5 text-xs text-slate-900 space-y-1">
            {(sec.items || []).filter(Boolean).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
