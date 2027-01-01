import React from "react";
import { Mail, Phone, MapPin, Download, ExternalLink, User } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../icons/SocialIcons";
import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "../../../utils/helpers";
import { extractPortfolioFields } from "./portfolioTemplateHelpers";

export default function DarkFuturisticPortfolio({ data, accentColor = "#38bdf8", onDownloadResume }) {
  const {
    profile, socialItems, skillGroups, projects, education,
    experience, certifications, achievements, services, contactInfo, customSections
  } = extractPortfolioFields(data);

  return (
    <div className="w-full bg-slate-950 text-slate-100 font-sans">
      <header className="px-6 py-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 bg-slate-950/95">
        <div className="font-bold text-sm tracking-widest uppercase text-white">
          {profile.fullName || "PORTFOLIO"}
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-slate-400">
          {profile.aboutMe && <a href="#df-about" className="hover:text-white">About</a>}
          {skillGroups.length > 0 && <a href="#df-skills" className="hover:text-white">Skills</a>}
          {projects.length > 0 && <a href="#df-projects" className="hover:text-white">Projects</a>}
          <a href="#df-contact" className="hover:text-white">Contact</a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-14 border-b border-slate-800/80 relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8 relative">
          <div className="flex-1 text-center sm:text-left space-y-4">
            {profile.jobTitle && (
              <div className="text-xs font-mono uppercase tracking-widest" style={{ color: accentColor }}>
                // {profile.jobTitle}
              </div>
            )}
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              {profile.fullName || "Your Full Name"}
            </h1>
            {profile.shortIntro && (
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                {profile.shortIntro}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              {projects.length > 0 && (
                <a
                  href="#df-projects"
                  className="px-5 py-2.5 rounded-lg text-slate-950 text-xs font-bold transition hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  Explore Work
                </a>
              )}
              {profile.includeResumeDownload !== false && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume PDF</span>
                </button>
              )}
            </div>

            {socialItems.length > 0 && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-2">
                {socialItems.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-slate-600"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {profile.showPhoto && (
            profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.fullName || "Profile"}
                className="w-36 h-36 rounded-full object-cover border-2 shadow-2xl shrink-0"
                style={{ borderColor: accentColor }}
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600 shrink-0">
                <User className="w-12 h-12" />
              </div>
            )
          )}
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">
        {profile.aboutMe && (
          <section id="df-about" className="space-y-2.5">
            <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>
              01. About Me
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{profile.aboutMe}</p>
          </section>
        )}

        {services.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>
              Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((srv) => (
                <div key={srv.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="font-bold text-sm text-white">{srv.title}</div>
                  {srv.description && <p className="text-xs text-slate-400 mt-1">{srv.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {skillGroups.length > 0 && (
          <section id="df-skills" className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>
              02. Technical Matrix
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillGroups.map((group) => (
                <div key={group.key} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase text-slate-400">{group.title}</h3>
                  {group.items.map((item) => (
                    <div key={item.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-200 font-medium">{item.name}</span>
                        <span className="font-mono text-slate-500">{item.level}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${item.level}%`, backgroundColor: accentColor }} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section id="df-projects" className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>
              03. Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((proj) => {
                const gitUrl = normalizeUrl(proj.githubUrl, "github");
                const liveUrl = normalizeUrl(proj.liveUrl, "website");
                return (
                  <div key={proj.id} className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
                    {proj.imageUrl && (
                      <img src={proj.imageUrl} alt={proj.name} className="w-full h-40 object-cover border-b border-slate-800" />
                    )}
                    <div className="p-4 flex-1 flex flex-col space-y-2.5">
                      <h3 className="font-bold text-sm text-white">{proj.name}</h3>
                      {proj.technologies && (
                        <div className="text-[11px] font-mono text-slate-400">{proj.technologies}</div>
                      )}
                      {proj.description && <p className="text-xs text-slate-300 leading-relaxed flex-1">{proj.description}</p>}
                      <div className="flex gap-3 pt-2 border-t border-slate-800 text-xs font-semibold">
                        {gitUrl && (
                          <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white flex items-center gap-1">
                            <GithubIcon className="w-3.5 h-3.5" /> Code
                          </a>
                        )}
                        {liveUrl && (
                          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1" style={{ color: accentColor }}>
                            <ExternalLink className="w-3.5 h-3.5" /> Live
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {(experience.length > 0 || education.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>
                  Experience
                </h2>
                {experience.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-sm text-white">{exp.role}</div>
                    <div className="text-xs text-slate-400">{[exp.companyName, exp.duration].filter(Boolean).join(" · ")}</div>
                    {exp.description && <p className="text-xs text-slate-300 mt-1.5">{exp.description}</p>}
                  </div>
                ))}
              </section>
            )}
            {education.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>
                  Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-sm text-white">{edu.degree}{edu.department ? ` — ${edu.department}` : ""}</div>
                    <div className="text-xs text-slate-400">{[edu.collegeName, edu.academicYear].filter(Boolean).join(" · ")}</div>
                    {edu.achievements && <p className="text-xs text-slate-300 mt-1">{edu.achievements}</p>}
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {(certifications.length > 0 || achievements.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {certifications.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-mono uppercase tracking-wider" style={{ color: accentColor }}>Certifications</h3>
                {certifications.map((c) => {
                  const certUrl = normalizeUrl(c.url, "website");
                  return (
                    <div key={c.id} className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      {certUrl ? (
                        <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline inline-flex items-center gap-1" style={{ color: accentColor }}>
                          <span>{c.name}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <div className="font-semibold text-white">{c.name}</div>
                      )}
                      <div className="text-slate-400">{[c.issuer, c.year].filter(Boolean).join(" · ")}</div>
                    </div>
                  );
                })}
              </div>
            )}
            {achievements.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-mono uppercase tracking-wider" style={{ color: accentColor }}>Achievements</h3>
                {achievements.map((a) => (
                  <div key={a.id} className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="font-semibold text-white">{a.title}</div>
                    {a.description && <div className="text-slate-400 mt-0.5">{a.description}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {customSections.map((sec) => (
          <section key={sec.id} className="space-y-2">
            <h2 className="text-sm font-mono uppercase tracking-widest" style={{ color: accentColor }}>{sec.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-line">{sec.content}</p>
          </section>
        ))}

        {/* Contact */}
        <section id="df-contact" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-base font-bold text-white">{contactInfo.heading || "Connect With Me"}</h2>
          {contactInfo.availability && <p className="text-xs font-mono" style={{ color: accentColor }}>{contactInfo.availability}</p>}
          {contactInfo.note && <p className="text-xs text-slate-400">{contactInfo.note}</p>}
          <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-1">
            {normalizeMailtoUrl(profile.email) && (
              <a href={normalizeMailtoUrl(profile.email)} className="flex items-center gap-1.5 hover:text-white">
                <Mail className="w-4 h-4" /> {profile.email}
              </a>
            )}
            {normalizeTelUrl(profile.phone) && (
              <a href={normalizeTelUrl(profile.phone)} className="flex items-center gap-1.5 hover:text-white">
                <Phone className="w-4 h-4" /> {profile.phone}
              </a>
            )}
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> {profile.location}
              </span>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
