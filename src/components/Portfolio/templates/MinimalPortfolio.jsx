import React from "react";
import { Mail, Phone, MapPin, Download, ExternalLink, User } from "lucide-react";
import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "../../../utils/helpers";
import { extractPortfolioFields } from "./portfolioTemplateHelpers";

export default function MinimalPortfolio({ data, accentColor = "#111827", onDownloadResume }) {
  const {
    profile, socialItems, skillGroups, projects, education,
    experience, certifications, achievements, services, contactInfo, customSections
  } = extractPortfolioFields(data);

  return (
    <div className="w-full bg-stone-50 text-stone-900 font-serif">
      <header className="max-w-3xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between border-b border-stone-200 gap-3 font-sans">
        <span className="font-semibold text-sm text-stone-900">{profile.fullName || "Portfolio"}</span>
        <nav className="flex flex-wrap gap-5 text-xs text-stone-500">
          {profile.aboutMe && <a href="#mp-about" className="hover:text-stone-900">About</a>}
          {projects.length > 0 && <a href="#mp-projects" className="hover:text-stone-900">Selected Work</a>}
          {experience.length > 0 && <a href="#mp-exp" className="hover:text-stone-900">Background</a>}
          <a href="#mp-contact" className="hover:text-stone-900">Contact</a>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 space-y-12">
        {/* Minimal Editorial Hero */}
        <section className="flex flex-col sm:flex-row items-center gap-8 pb-10 border-b border-stone-200">
          {profile.showPhoto && (
            profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.fullName || "Profile"}
                className="w-28 h-28 rounded-full object-cover border border-stone-300 shrink-0"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-stone-200 flex items-center justify-center text-stone-400 shrink-0">
                <User className="w-10 h-10" />
              </div>
            )
          )}
          <div className="space-y-2.5 text-center sm:text-left font-sans">
            <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-stone-900 font-serif">
              {profile.fullName || "Your Full Name"}
            </h1>
            {profile.jobTitle && (
              <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: accentColor }}>
                {profile.jobTitle}
              </p>
            )}
            {profile.shortIntro && (
              <p className="text-sm text-stone-600 leading-relaxed max-w-xl">{profile.shortIntro}</p>
            )}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              {profile.includeResumeDownload !== false && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white rounded-md"
                  style={{ backgroundColor: accentColor }}
                >
                  <Download className="w-3.5 h-3.5" /> Download Resume
                </button>
              )}
              {socialItems.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-stone-600 hover:text-stone-900 underline underline-offset-4"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {profile.aboutMe && (
          <section id="mp-about" className="space-y-2.5 font-sans">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">About</h2>
            <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">{profile.aboutMe}</p>
          </section>
        )}

        {skillGroups.length > 0 && (
          <section className="space-y-3 font-sans">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">Capabilities & Skills</h2>
            <div className="space-y-2.5">
              {skillGroups.map((g) => (
                <div key={g.key} className="flex flex-col sm:flex-row gap-2 text-xs border-b border-stone-200/70 pb-2">
                  <span className="font-semibold text-stone-800 sm:w-44 shrink-0">{g.title}</span>
                  <span className="text-stone-600">{g.items.map((i) => i.name).join(" · ")}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section id="mp-projects" className="space-y-5 font-sans">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">Selected Projects</h2>
            <div className="space-y-5">
              {projects.map((proj) => {
                const gitUrl = normalizeUrl(proj.githubUrl, "github");
                const liveUrl = normalizeUrl(proj.liveUrl, "website");
                return (
                  <article key={proj.id} className="bg-white border border-stone-200 rounded-lg p-5 space-y-2.5">
                    {proj.imageUrl && (
                      <img src={proj.imageUrl} alt={proj.name} className="w-full h-44 object-cover rounded border border-stone-100" />
                    )}
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <h3 className="font-serif text-lg text-stone-900">{proj.name}</h3>
                      <div className="flex gap-3 text-xs font-medium">
                        {gitUrl && <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="underline text-stone-600">GitHub</a>}
                        {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="underline text-stone-900 inline-flex items-center gap-1">Live <ExternalLink className="w-3 h-3" /></a>}
                      </div>
                    </div>
                    {proj.technologies && <div className="text-xs text-stone-500">{proj.technologies}</div>}
                    {proj.description && <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{proj.description}</p>}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {(experience.length > 0 || education.length > 0) && (
          <div id="mp-exp" className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
            {experience.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">Experience</h2>
                {experience.map((e) => (
                  <div key={e.id} className="text-xs space-y-0.5">
                    <div className="font-semibold text-stone-900">{e.role}</div>
                    <div className="text-stone-500">{[e.companyName, e.duration].filter(Boolean).join(" · ")}</div>
                    {e.description && <p className="text-stone-600 pt-1">{e.description}</p>}
                  </div>
                ))}
              </section>
            )}
            {education.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs space-y-0.5">
                    <div className="font-semibold text-stone-900">{edu.degree}{edu.department ? `, ${edu.department}` : ""}</div>
                    <div className="text-stone-500">{[edu.collegeName, edu.academicYear].filter(Boolean).join(" · ")}</div>
                    {edu.achievements && <p className="text-stone-600 pt-0.5">{edu.achievements}</p>}
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {services.length > 0 && (
          <section className="space-y-2.5 font-sans">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {services.map((s) => (
                <div key={s.id} className="p-3 bg-white border border-stone-200 rounded-md">
                  <div className="font-semibold text-stone-900">{s.title}</div>
                  {s.description && <div className="text-stone-600 mt-1">{s.description}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {(certifications.length > 0 || achievements.length > 0) && (
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans text-xs">
            {certifications.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold uppercase tracking-widest text-stone-400">Certifications</h3>
                {certifications.map((c) => {
                  const certUrl = normalizeUrl(c.url, "website");
                  return (
                    <div key={c.id} className="text-stone-700">
                      {certUrl ? (
                        <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline hover:text-stone-900">
                          {c.name}
                        </a>
                      ) : (
                        <strong>{c.name}</strong>
                      )} {c.issuer ? `— ${c.issuer}` : ""} {c.year ? `(${c.year})` : ""}
                    </div>
                  );
                })}
              </div>
            )}
            {achievements.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold uppercase tracking-widest text-stone-400">Achievements</h3>
                {achievements.map((a) => (
                  <div key={a.id} className="text-stone-700">
                    <strong>{a.title}</strong> {a.description ? `— ${a.description}` : ""}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {customSections.map((sec) => (
          <section key={sec.id} className="space-y-2 font-sans">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">{sec.title}</h2>
            <p className="text-xs sm:text-sm text-stone-700 whitespace-pre-line">{sec.content}</p>
          </section>
        ))}

        <footer id="mp-contact" className="pt-8 border-t border-stone-200 font-sans space-y-2 text-xs text-stone-600">
          <div className="font-serif text-lg text-stone-900">{contactInfo.heading || "Contact"}</div>
          {contactInfo.note && <p>{contactInfo.note}</p>}
          <div className="flex flex-wrap gap-4 pt-1">
            {normalizeMailtoUrl(profile.email) && <a href={normalizeMailtoUrl(profile.email)} className="flex items-center gap-1 hover:text-stone-900"><Mail className="w-3.5 h-3.5" /> {profile.email}</a>}
            {normalizeTelUrl(profile.phone) && <a href={normalizeTelUrl(profile.phone)} className="flex items-center gap-1 hover:text-stone-900"><Phone className="w-3.5 h-3.5" /> {profile.phone}</a>}
            {profile.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {profile.location}</span>}
          </div>
        </footer>
      </main>
    </div>
  );
}
