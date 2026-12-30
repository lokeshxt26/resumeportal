import React from "react";
import { Mail, Phone, MapPin, Globe, ExternalLink } from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon } from "../icons/SocialIcons";
import { cleanDisplayUrl, formatDate, normalizeUrl } from "../../utils/helpers";
import { extractResumeFields } from "./resumeHelpers";

export default function MinimalistTemplate({ data, themeColor, fontFamily, fontSize, pageCount = 1 }) {
  const {
    personalInfo, careerObjective, summary, experiences, education,
    technicalSkills, softSkills, skills, projects, certifications,
    languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data);

  const hasAnySkills = technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0;
  const paddingCls = pageCount === 1 ? "p-7 sm:p-9" : "p-8 sm:p-11";

  return (
    <div
      className={`w-full bg-white text-stone-900 ${paddingCls} leading-relaxed`}
      style={{ fontFamily, fontSize: `${fontSize}px` }}
    >
      {/* Clean Minimalist Centered Header */}
      <div className="border-b border-stone-200 pb-5 text-center">
        {personalInfo.showPhoto && personalInfo.photoUrl && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName || "Profile"}
            className="w-20 h-20 rounded-full object-cover mx-auto mb-3 border border-stone-300"
          />
        )}
        <h1 className="text-3xl font-light tracking-tight text-stone-900">
          {personalInfo.fullName || "Your Full Name"}
        </h1>
        {personalInfo.jobTitle && (
          <p className="text-sm uppercase tracking-widest mt-1 font-medium" style={{ color: themeColor }}>
            {personalInfo.jobTitle}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 mt-3 text-xs text-stone-500">
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1 hover:text-stone-900">
              <Mail className="w-3 h-3" />
              <span>{personalInfo.email}</span>
            </a>
          )}
          {personalInfo.phone && (
            <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-1 hover:text-stone-900">
              <Phone className="w-3 h-3" />
              <span>{personalInfo.phone}</span>
            </a>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{personalInfo.location}</span>
            </span>
          )}
          {links.websiteUrl && (
            <a href={links.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-stone-900 underline">
              <Globe className="w-3 h-3" />
              <span>{cleanDisplayUrl(links.websiteUrl)}</span>
            </a>
          )}
          {links.linkedinUrl && (
            <a href={links.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-700">
              <LinkedinIcon className="w-3 h-3" />
              <span>LinkedIn</span>
            </a>
          )}
          {links.githubUrl && (
            <a href={links.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-stone-900">
              <GithubIcon className="w-3 h-3" />
              <span>GitHub</span>
            </a>
          )}
          {links.instagramUrl && (
            <a href={links.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-pink-700">
              <InstagramIcon className="w-3 h-3" />
              <span>Instagram</span>
            </a>
          )}
        </div>
      </div>

      {/* Career Objective */}
      {careerObjective && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1.5">Career Objective</h2>
          <p className="text-stone-700 text-sm leading-relaxed">{careerObjective}</p>
        </section>
      )}

      {/* Professional Summary */}
      {summary && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1.5">Summary</h2>
          <p className="text-stone-700 text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-3">Experience</h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div className="font-semibold text-stone-900 text-sm">
                    {exp.role}, <span className="font-normal text-stone-600">{exp.company}</span>
                  </div>
                  <div className="text-xs text-stone-400 font-mono">
                    {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                  </div>
                </div>
                {exp.location && <div className="text-xs text-stone-400">{exp.location}</div>}
                {exp.description && (
                  <p className="text-stone-600 text-xs sm:text-sm mt-1 whitespace-pre-line leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-3">Projects</h2>
          <div className="space-y-3">
            {projects.map((proj) => {
              const liveUrl = normalizeUrl(proj.liveUrl, "website");
              const gitUrl = normalizeUrl(proj.githubUrl, "github");
              return (
                <div key={proj.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-stone-900 text-sm">
                      {proj.name}
                      {proj.techStack && <span className="font-normal text-stone-500 text-xs ml-2">/ {proj.techStack}</span>}
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      {gitUrl && (
                        <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-stone-700 flex items-center gap-1">
                          <span>Source</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {liveUrl && (
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-stone-900 font-medium flex items-center gap-1">
                          <span>Demo</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  {proj.description && (
                    <p className="text-stone-600 text-xs mt-1 whitespace-pre-line leading-relaxed">{proj.description}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Skills */}
      {hasAnySkills && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">Skills</h2>
          <div className="space-y-1.5 text-xs">
            {technicalSkills.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                <span className="font-semibold text-stone-700 min-w-32">Technical Skills:</span>
                <span className="text-stone-600">{technicalSkills.join(", ")}</span>
              </div>
            )}
            {softSkills.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                <span className="font-semibold text-stone-700 min-w-32">Soft Skills:</span>
                <span className="text-stone-600">{softSkills.join(", ")}</span>
              </div>
            )}
            {skills.map((s) => (
              <div key={s.id} className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                {s.category && <span className="font-semibold text-stone-700 min-w-32">{s.category}:</span>}
                <span className="text-stone-600">{Array.isArray(s.items) ? s.items.join(", ") : s.items}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certifications */}
      {(education.length > 0 || certifications.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5 break-inside-avoid">
          {education.length > 0 && (
            <section>
              <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">Education</h2>
              <div className="space-y-2 text-xs">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-semibold text-stone-900">{edu.degree}{edu.fieldOfStudy ? ` — ${edu.fieldOfStudy}` : ""}</div>
                    <div className="text-stone-600">{edu.institution}</div>
                    <div className="text-stone-400">{formatDate(edu.startDate)} – {formatDate(edu.endDate)} {edu.grade ? `(${edu.grade})` : ""}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
          {certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">Certifications</h2>
              <div className="space-y-2 text-xs">
                {certifications.map((c) => {
                  const certUrl = normalizeUrl(c.url, "website");
                  return (
                    <div key={c.id}>
                      {certUrl ? (
                        <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-stone-900 hover:underline inline-flex items-center gap-1">
                          <span>{c.name}</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                        </a>
                      ) : (
                        <div className="font-semibold text-stone-900">{c.name}</div>
                      )}
                      <div className="text-stone-500">{[c.issuer, c.date].filter(Boolean).join(" · ")}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">Achievements</h2>
          <ul className="space-y-1 text-xs text-stone-600">
            {achievements.map((ach) => (
              <li key={ach.id}>
                <span className="font-semibold text-stone-900">{ach.title}</span>
                {(ach.issuer || ach.date) && ` · ${[ach.issuer, ach.date].filter(Boolean).join(", ")}`}
                {ach.description && ` — ${ach.description}`}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Languages & Hobbies */}
      {(languages.length > 0 || hobbies.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5 pt-4 border-t border-stone-200 break-inside-avoid text-xs">
          {languages.length > 0 && (
            <section>
              <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1.5">Languages</h2>
              <p className="text-stone-600">{languages.map((l) => `${l.name} (${l.proficiency})`).join(" · ")}</p>
            </section>
          )}
          {hobbies.length > 0 && (
            <section>
              <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1.5">Hobbies</h2>
              <p className="text-stone-600">{hobbies.join(" · ")}</p>
            </section>
          )}
        </div>
      )}

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mt-4 pt-3 border-t border-stone-100 break-inside-avoid">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1.5">{sec.title}</h2>
          <ul className="list-disc pl-5 text-xs text-stone-600 space-y-1">
            {(sec.items || []).filter(Boolean).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
