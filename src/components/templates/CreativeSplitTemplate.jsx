import React from "react";
import { Mail, Phone, MapPin, Globe, ExternalLink, User } from "lucide-react";
import { LinkedinIcon, GithubIcon, InstagramIcon } from "../icons/SocialIcons";
import { cleanDisplayUrl, formatDate, normalizeUrl } from "../../utils/helpers";
import { extractResumeFields } from "./resumeHelpers";

export default function CreativeSplitTemplate({ data, themeColor, fontFamily, fontSize, pageCount = 1 }) {
  const {
    personalInfo, careerObjective, summary, experiences, education,
    technicalSkills, softSkills, skills, projects, certifications,
    languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data);

  const hasAnySkills = technicalSkills.length > 0 || softSkills.length > 0 || skills.length > 0;

  return (
    <div
      className="w-full bg-white text-slate-800 flex flex-col md:flex-row min-h-full"
      style={{ fontFamily, fontSize: `${fontSize}px` }}
    >
      {/* Left Sidebar */}
      <div
        className="w-full md:w-[34%] p-6 sm:p-7 text-white flex flex-col space-y-5 shrink-0"
        style={{ backgroundColor: themeColor }}
      >
        <div className="text-center">
          {personalInfo.showPhoto && personalInfo.photoUrl ? (
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName || "Profile"}
              className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-white/30 shadow-md mb-3"
            />
          ) : (
            <div className="w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-3">
              <User className="w-10 h-10 text-white/80" />
            </div>
          )}
          <h1 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-xs font-medium text-white/85 mt-1 uppercase tracking-wider">
              {personalInfo.jobTitle}
            </p>
          )}
        </div>

        {/* Contact Info */}
        <div className="space-y-2.5 pt-4 border-t border-white/20 text-xs text-white/90">
          <h3 className="font-bold uppercase tracking-wider text-white/75 text-[11px]">Contact & Links</h3>
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 hover:text-white break-all">
              <Mail className="w-3.5 h-3.5 shrink-0 text-white/75" />
              <span>{personalInfo.email}</span>
            </a>
          )}
          {personalInfo.phone && (
            <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="w-3.5 h-3.5 shrink-0 text-white/75" />
              <span>{personalInfo.phone}</span>
            </a>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-white/75" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {links.websiteUrl && (
            <a href={links.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline font-medium">
              <Globe className="w-3.5 h-3.5 shrink-0 text-white/75" />
              <span className="truncate">{cleanDisplayUrl(links.websiteUrl)}</span>
            </a>
          )}
          {links.linkedinUrl && (
            <a href={links.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline font-medium">
              <LinkedinIcon className="w-3.5 h-3.5 shrink-0 fill-white" />
              <span>LinkedIn Profile</span>
            </a>
          )}
          {links.githubUrl && (
            <a href={links.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline font-medium">
              <GithubIcon className="w-3.5 h-3.5 shrink-0 fill-white" />
              <span>GitHub Repositories</span>
            </a>
          )}
          {links.instagramUrl && (
            <a href={links.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline font-medium">
              <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Instagram</span>
            </a>
          )}
        </div>

        {/* Sidebar Skills */}
        {hasAnySkills && (
          <div className="space-y-3 pt-4 border-t border-white/20 text-xs">
            <h3 className="font-bold uppercase tracking-wider text-white/75 text-[11px]">Skills</h3>
            {technicalSkills.length > 0 && (
              <div>
                <div className="font-semibold text-white mb-1">Technical</div>
                <div className="flex flex-wrap gap-1">
                  {technicalSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white/15 rounded text-[11px] text-white">{s}</span>
                  ))}
                </div>
              </div>
            )}
            {softSkills.length > 0 && (
              <div>
                <div className="font-semibold text-white mb-1">Soft Skills</div>
                <div className="flex flex-wrap gap-1">
                  {softSkills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white/15 rounded text-[11px] text-white">{s}</span>
                  ))}
                </div>
              </div>
            )}
            {skills.map((cat) => (
              <div key={cat.id}>
                {cat.category && <div className="font-semibold text-white mb-1">{cat.category}</div>}
                <div className="flex flex-wrap gap-1">
                  {(cat.items || []).map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white/15 rounded text-[11px] text-white">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Sidebar Languages & Hobbies */}
        {languages.length > 0 && (
          <div className="space-y-2 pt-4 border-t border-white/20 text-xs">
            <h3 className="font-bold uppercase tracking-wider text-white/75 text-[11px]">Languages</h3>
            {languages.map((l) => (
              <div key={l.id} className="flex justify-between gap-2 text-white/90">
                <span className="font-medium">{l.name}</span>
                <span className="text-white/70">{l.proficiency}</span>
              </div>
            ))}
          </div>
        )}

        {hobbies.length > 0 && (
          <div className="space-y-1.5 pt-4 border-t border-white/20 text-xs">
            <h3 className="font-bold uppercase tracking-wider text-white/75 text-[11px]">Interests</h3>
            <p className="text-white/85">{hobbies.join(" · ")}</p>
          </div>
        )}
      </div>

      {/* Right Main Column */}
      <div className={`flex-1 ${pageCount === 1 ? "p-6 sm:p-7" : "p-7 sm:p-9"} space-y-5`}>
        {careerObjective && (
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Career Objective
            </h2>
            <p className="text-slate-700 text-sm leading-relaxed">{careerObjective}</p>
          </section>
        )}

        {summary && (
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Professional Summary
            </h2>
            <p className="text-slate-700 text-sm leading-relaxed">{summary}</p>
          </section>
        )}

        {experiences.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-3" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm">{exp.role}</h3>
                    <span className="text-xs text-slate-500 font-medium">
                      {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600">
                    {exp.company}{exp.location ? ` · ${exp.location}` : ""}
                  </div>
                  {exp.description && (
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 whitespace-pre-line leading-relaxed">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-2.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => {
                const liveUrl = normalizeUrl(proj.liveUrl, "website");
                const gitUrl = normalizeUrl(proj.githubUrl, "github");
                return (
                  <div key={proj.id} className="break-inside-avoid">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">{proj.name}</h3>
                      <div className="flex items-center gap-2 text-xs">
                        {gitUrl && (
                          <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:underline inline-flex items-center gap-1">
                            <span>Code</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                        {liveUrl && (
                          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline inline-flex items-center gap-1" style={{ color: themeColor }}>
                            <span>Live</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    {proj.techStack && <div className="text-xs text-slate-500 font-medium">{proj.techStack}</div>}
                    {proj.description && <p className="text-slate-600 text-xs mt-1 whitespace-pre-line">{proj.description}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-2.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Education
            </h2>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {edu.degree}{edu.fieldOfStudy ? ` — ${edu.fieldOfStudy}` : ""}
                    </h3>
                    <span className="text-xs text-slate-500">{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</span>
                  </div>
                  <div className="text-xs text-slate-600">{edu.institution}{edu.grade ? ` · ${edu.grade}` : ""}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Certifications
            </h2>
            <div className="space-y-1.5 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id}>
                  <span className="font-semibold text-slate-900">{cert.name}</span>
                  {(cert.issuer || cert.date) && (
                    <span className="text-slate-500"> — {[cert.issuer, cert.date].filter(Boolean).join(" · ")}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {achievements.length > 0 && (
          <section className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-2" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              Achievements
            </h2>
            <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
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

        {customSections.map((sec) => (
          <section key={sec.id} className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b-2 pb-1 mb-1.5" style={{ color: themeColor, borderColor: `${themeColor}33` }}>
              {sec.title}
            </h2>
            <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
              {(sec.items || []).filter(Boolean).map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
