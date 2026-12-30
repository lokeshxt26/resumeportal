import React from "react";
import {
  Mail, Phone, MapPin, Globe,
  ExternalLink, Calendar, Award, BookOpen, Briefcase, Code, Terminal, Sparkles, Target, Trophy, Heart
} from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon } from "../icons/SocialIcons";
import { cleanDisplayUrl, formatDate, normalizeUrl } from "../../utils/helpers";
import { extractResumeFields } from "./resumeHelpers";

export default function ModernTechTemplate({ data, themeColor, fontFamily, fontSize, pageCount = 1 }) {
  const {
    personalInfo, careerObjective, summary, experiences, education,
    technicalSkills, softSkills, skills, projects, certifications,
    languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data);

  const hasAnySkills = technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0;
  const compactMode = pageCount === 1;

  return (
    <div
      className={`w-full bg-white text-slate-800 ${compactMode ? "p-7 sm:p-8" : "p-8 sm:p-10"} leading-relaxed`}
      style={{ fontFamily, fontSize: `${fontSize}px` }}
    >
      {/* Top Accent Strip */}
      <div
        className="h-2 rounded-t-md -mt-7 sm:-mt-8 -mx-7 sm:-mx-8 mb-5"
        style={{ backgroundColor: themeColor }}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 pb-5 border-b border-slate-200">
        <div className="flex-1 text-center sm:text-left min-w-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-base font-semibold mt-0.5" style={{ color: themeColor }}>
              {personalInfo.jobTitle}
            </p>
          )}

          {/* Contact & Social Badges */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mt-3 text-xs">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{personalInfo.email}</span>
              </a>
            )}
            {personalInfo.phone && (
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{personalInfo.phone}</span>
              </a>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                <MapPin className="w-3.5 h-3.5" />
                <span>{personalInfo.location}</span>
              </span>
            )}
            {links.websiteUrl && (
              <a
                href={links.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 font-medium"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{cleanDisplayUrl(links.websiteUrl)}</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
            {links.githubUrl && (
              <a
                href={links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 text-white font-medium"
              >
                <GithubIcon className="w-3.5 h-3.5 fill-white" />
                <span>GitHub</span>
              </a>
            )}
            {links.linkedinUrl && (
              <a
                href={links.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium"
              >
                <LinkedinIcon className="w-3.5 h-3.5 fill-blue-700" />
                <span>LinkedIn</span>
              </a>
            )}
            {links.instagramUrl && (
              <a
                href={links.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-pink-50 text-pink-700 font-medium"
              >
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
            className="w-24 h-24 rounded-xl object-cover border-2 shrink-0 shadow-xs"
            style={{ borderColor: themeColor }}
          />
        )}
      </div>

      {/* Career Objective */}
      {careerObjective && (
        <section className="mt-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1.5" style={{ color: themeColor }}>
            <Target className="w-3.5 h-3.5" />
            Career Objective
          </h2>
          <p className="text-slate-700 text-sm leading-relaxed">{careerObjective}</p>
        </section>
      )}

      {/* Professional Summary */}
      {summary && (
        <section className="mt-4 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1.5" style={{ color: themeColor }}>
            <Terminal className="w-3.5 h-3.5" />
            Professional Summary
          </h2>
          <p className="text-slate-700 text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Skills Matrix */}
      {hasAnySkills && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2.5" style={{ color: themeColor }}>
            <Sparkles className="w-3.5 h-3.5" />
            Skills
          </h2>
          <div className="space-y-2">
            {technicalSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-700 mr-1">Technical:</span>
                {technicalSkills.map((item, i) => (
                  <span key={i} className="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-800 rounded border border-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            )}
            {softSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-700 mr-1">Soft Skills:</span>
                {softSkills.map((item, i) => (
                  <span key={i} className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-800 rounded border border-blue-100">
                    {item}
                  </span>
                ))}
              </div>
            )}
            {skills.map((cat) => (
              <div key={cat.id} className="flex flex-wrap items-center gap-1.5">
                {cat.category && <span className="text-xs font-bold text-slate-700 mr-1">{cat.category}:</span>}
                {(cat.items || []).map((item, i) => (
                  <span key={i} className="px-2 py-0.5 text-xs font-medium bg-slate-50 text-slate-700 rounded border border-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3" style={{ color: themeColor }}>
            <Briefcase className="w-3.5 h-3.5" />
            Work Experience
          </h2>
          <div className="space-y-4 border-l-2 border-slate-200 ml-1.5 pl-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative break-inside-avoid">
                <div className="w-2.5 h-2.5 rounded-full absolute -left-[21px] top-1.5 border-2 border-white" style={{ backgroundColor: themeColor }} />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{exp.role}</h3>
                    <div className="text-xs font-semibold text-slate-600">
                      {exp.company}{exp.location ? ` · ${exp.location}` : ""}
                    </div>
                  </div>
                  {(exp.startDate || exp.endDate || exp.current) && (
                    <div className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}</span>
                    </div>
                  )}
                </div>
                {exp.description && (
                  <p className="text-slate-600 text-xs sm:text-sm mt-1.5 whitespace-pre-line leading-relaxed">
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
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2.5" style={{ color: themeColor }}>
            <Code className="w-3.5 h-3.5" />
            Projects
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {projects.map((proj) => {
              const liveUrl = normalizeUrl(proj.liveUrl, "website");
              const gitUrl = normalizeUrl(proj.githubUrl, "github");
              return (
                <div key={proj.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 break-inside-avoid">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">{proj.name}</h3>
                    <div className="flex items-center gap-2 text-xs">
                      {gitUrl && (
                        <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline flex items-center gap-1 font-medium">
                          <span>GitHub</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {liveUrl && (
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline flex items-center gap-1" style={{ color: themeColor }}>
                          <span>Live Demo</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  {proj.techStack && (
                    <div className="text-xs font-mono text-slate-500 mt-0.5">{proj.techStack}</div>
                  )}
                  {proj.description && (
                    <p className="text-slate-600 text-xs mt-1.5 whitespace-pre-line leading-relaxed">{proj.description}</p>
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
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2.5" style={{ color: themeColor }}>
            <BookOpen className="w-3.5 h-3.5" />
            Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {education.map((edu) => (
              <div key={edu.id} className="p-3 rounded-lg border border-slate-200 bg-white break-inside-avoid">
                <div className="font-bold text-slate-900 text-sm">
                  {edu.degree}{edu.fieldOfStudy ? ` — ${edu.fieldOfStudy}` : ""}
                </div>
                <div className="text-xs text-slate-600 font-medium mt-0.5">{edu.institution}</div>
                <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                  <span>{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</span>
                  {edu.grade && <span className="font-semibold text-slate-700">{edu.grade}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2" style={{ color: themeColor }}>
            <Trophy className="w-3.5 h-3.5" />
            Achievements
          </h2>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {achievements.map((ach) => (
              <li key={ach.id} className="flex items-start gap-2">
                <span className="font-bold" style={{ color: themeColor }}>•</span>
                <div>
                  <span className="font-semibold text-slate-900">{ach.title}</span>
                  {(ach.issuer || ach.date) && (
                    <span className="text-slate-500"> ({[ach.issuer, ach.date].filter(Boolean).join(", ")})</span>
                  )}
                  {ach.description && <p className="text-slate-600 mt-0.5">{ach.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Certifications & Languages */}
      {(certifications.length > 0 || languages.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 pt-4 border-t border-slate-200 break-inside-avoid">
          {certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2" style={{ color: themeColor }}>
                <Award className="w-3.5 h-3.5" />
                Certifications
              </h2>
              <div className="space-y-1.5 text-xs">
                {certifications.map((cert) => {
                  const certUrl = normalizeUrl(cert.url, "website");
                  return (
                    <div key={cert.id}>
                      <div className="font-semibold text-slate-900">
                        {certUrl ? (
                          <a href={certUrl} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1">
                            <span>{cert.name}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          cert.name
                        )}
                      </div>
                      <div className="text-slate-500">{[cert.issuer, cert.date].filter(Boolean).join(" · ")}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2" style={{ color: themeColor }}>
                <Globe className="w-3.5 h-3.5" />
                Languages
              </h2>
              <div className="space-y-1 text-xs">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between">
                    <span className="font-semibold text-slate-800">{lang.name}</span>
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
        <section className="mt-4 pt-3 border-t border-slate-100 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1.5" style={{ color: themeColor }}>
            <Heart className="w-3.5 h-3.5" />
            Hobbies & Interests
          </h2>
          <p className="text-xs text-slate-600">{hobbies.join(" · ")}</p>
        </section>
      )}

      {/* Custom Sections */}
      {customSections.map((sec) => (
        <section key={sec.id} className="mt-4 pt-3 border-t border-slate-100 break-inside-avoid">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: themeColor }}>
            {sec.title}
          </h2>
          <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
            {(sec.items || []).filter(Boolean).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
