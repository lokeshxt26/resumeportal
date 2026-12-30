import React from "react";
import { Mail, Phone, MapPin, Globe, ExternalLink } from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon } from "../icons/SocialIcons";
import { cleanDisplayUrl, formatDate, normalizeUrl } from "../../utils/helpers";
import { extractResumeFields } from "./resumeHelpers";

export default function CorporateTemplate({ data, themeColor, fontFamily, fontSize, pageCount = 1 }) {
  const {
    personalInfo, careerObjective, summary, experiences, education,
    technicalSkills, softSkills, skills, projects, certifications,
    languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data);

  const hasAnySkills = technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0;
  const paddingCls = pageCount === 1 ? "p-7 sm:p-9" : "p-8 sm:p-11";

  return (
    <div
      className={`w-full bg-white text-slate-800 ${paddingCls} leading-relaxed`}
      style={{ fontFamily, fontSize: `${fontSize}px` }}
    >
      {/* Classic Header */}
      <div
        className="flex flex-col sm:flex-row items-center sm:items-start justify-between border-b-2 pb-4 gap-4"
        style={{ borderColor: themeColor }}
      >
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight uppercase" style={{ color: themeColor }}>
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-base font-medium text-slate-600 mt-0.5">{personalInfo.jobTitle}</p>
          )}

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 mt-3 text-xs text-slate-600">
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1 hover:text-slate-900">
                <Mail className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <span>{personalInfo.email}</span>
              </a>
            )}
            {personalInfo.phone && (
              <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-1 hover:text-slate-900">
                <Phone className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <span>{personalInfo.phone}</span>
              </a>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <span>{personalInfo.location}</span>
              </span>
            )}
            {links.websiteUrl && (
              <a href={links.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline font-medium" style={{ color: themeColor }}>
                <Globe className="w-3.5 h-3.5" />
                <span>{cleanDisplayUrl(links.websiteUrl)}</span>
              </a>
            )}
            {links.linkedinUrl && (
              <a href={links.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-700 hover:underline font-medium">
                <LinkedinIcon className="w-3.5 h-3.5 fill-blue-700" />
                <span>LinkedIn</span>
              </a>
            )}
            {links.githubUrl && (
              <a href={links.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-900 hover:underline font-medium">
                <GithubIcon className="w-3.5 h-3.5 fill-slate-900" />
                <span>GitHub</span>
              </a>
            )}
            {links.instagramUrl && (
              <a href={links.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-pink-700 hover:underline font-medium">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            )}
          </div>
        </div>

        {personalInfo.showPhoto && personalInfo.photoUrl && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName || "Profile"}
            className="w-24 h-24 rounded-md object-cover border shrink-0 shadow-xs"
            style={{ borderColor: themeColor }}
          />
        )}
      </div>

      {/* Career Objective */}
      {careerObjective && (
        <section className="mt-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Career Objective
          </h2>
          <p className="text-slate-700 leading-relaxed text-sm">{careerObjective}</p>
        </section>
      )}

      {/* Professional Summary */}
      {summary && (
        <section className="mt-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Professional Summary
          </h2>
          <p className="text-slate-700 leading-relaxed text-sm">{summary}</p>
        </section>
      )}

      {/* Work Experience */}
      {experiences.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-3" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {exp.role} <span className="font-medium text-slate-600">— {exp.company}</span>
                  </h3>
                  <div className="text-xs font-medium text-slate-500">
                    {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                  </div>
                </div>
                {exp.location && <div className="text-xs text-slate-500">{exp.location}</div>}
                {exp.description && (
                  <p className="text-slate-700 text-xs sm:text-sm mt-1 whitespace-pre-line leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {hasAnySkills && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Core Competencies & Skills
          </h2>
          <div className="space-y-1.5 text-xs sm:text-sm">
            {technicalSkills.length > 0 && (
              <div>
                <span className="font-bold text-slate-900">Technical Skills: </span>
                <span className="text-slate-700">{technicalSkills.join(", ")}</span>
              </div>
            )}
            {softSkills.length > 0 && (
              <div>
                <span className="font-bold text-slate-900">Soft Skills: </span>
                <span className="text-slate-700">{softSkills.join(", ")}</span>
              </div>
            )}
            {skills.map((cat) => (
              <div key={cat.id}>
                {cat.category && <span className="font-bold text-slate-900">{cat.category}: </span>}
                <span className="text-slate-700">{(cat.items || []).join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Key Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => {
              const liveUrl = normalizeUrl(proj.liveUrl, "website");
              const gitUrl = normalizeUrl(proj.githubUrl, "github");
              return (
                <div key={proj.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {proj.name}
                      {proj.techStack && (
                        <span className="text-xs font-normal text-slate-500 ml-2">({proj.techStack})</span>
                      )}
                    </h3>
                    <div className="flex items-center gap-3 text-xs">
                      {gitUrl && (
                        <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline flex items-center gap-1">
                          <span>GitHub</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {liveUrl && (
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline flex items-center gap-1" style={{ color: themeColor }}>
                          <span>Live</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  {proj.description && (
                    <p className="text-slate-700 text-xs sm:text-sm mt-1 whitespace-pre-line">{proj.description}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Education
          </h2>
          <div className="space-y-2.5">
            {education.map((edu) => (
              <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between break-inside-avoid">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                  </h3>
                  <div className="text-xs text-slate-600">{edu.institution}{edu.location ? ` · ${edu.location}` : ""}</div>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <div>{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</div>
                  {edu.grade && <div className="font-semibold text-slate-700">{edu.grade}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Achievements & Honors
          </h2>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
            {achievements.map((ach) => (
              <li key={ach.id}>
                <span className="font-semibold text-slate-900">{ach.title}</span>
                {(ach.issuer || ach.date) && ` (${[ach.issuer, ach.date].filter(Boolean).join(", ")})`}
                {ach.description && ` — ${ach.description}`}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Certifications & Languages */}
      {(certifications.length > 0 || languages.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5 break-inside-avoid">
          {certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
                Certifications
              </h2>
              <div className="space-y-1.5 text-xs">
                {certifications.map((cert) => {
                  const certUrl = normalizeUrl(cert.url, "website");
                  return (
                    <div key={cert.id}>
                      {certUrl ? (
                        <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 hover:underline inline-flex items-center gap-1">
                          <span>{cert.name}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ) : (
                        <div className="font-semibold text-slate-900">{cert.name}</div>
                      )}
                      <div className="text-slate-500">{[cert.issuer, cert.date].filter(Boolean).join(" · ")}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
                Languages
              </h2>
              <div className="space-y-1 text-xs">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between">
                    <span className="font-semibold text-slate-900">{lang.name}</span>
                    <span className="text-slate-500">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Hobbies */}
      {hobbies.length > 0 && (
        <section className="mt-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            Hobbies & Interests
          </h2>
          <p className="text-xs text-slate-700">{hobbies.join(", ")}</p>
        </section>
      )}

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mt-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
            {sec.title}
          </h2>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
            {(sec.items || []).filter(Boolean).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
