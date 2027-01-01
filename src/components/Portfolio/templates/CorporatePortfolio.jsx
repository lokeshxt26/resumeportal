import React from "react";
import { Mail, Phone, MapPin, Download, ExternalLink, User } from "lucide-react";
import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "../../../utils/helpers";
import { extractPortfolioFields } from "./portfolioTemplateHelpers";

export default function CorporatePortfolio({ data, accentColor = "#1e3a8a", onDownloadResume }) {
  const {
    profile, socialItems, skillGroups, projects, education,
    experience, certifications, achievements, services, contactInfo, customSections
  } = extractPortfolioFields(data);

  return (
    <div className="w-full bg-white text-slate-800 font-sans">
      <header className="border-b border-slate-200 px-6 py-4 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-6 rounded-sm" style={{ backgroundColor: accentColor }} />
          <span className="font-bold text-sm text-slate-900">{profile.fullName || "Executive Profile"}</span>
        </div>
        <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
          {profile.aboutMe && <a href="#cp-about" className="hover:text-slate-900">Profile</a>}
          {experience.length > 0 && <a href="#cp-exp" className="hover:text-slate-900">Experience</a>}
          {projects.length > 0 && <a href="#cp-projects" className="hover:text-slate-900">Portfolio</a>}
          <a href="#cp-contact" className="hover:text-slate-900">Contact</a>
        </div>
      </header>

      <section className="bg-slate-900 text-white px-6 py-12">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-7">
          {profile.showPhoto && (
            profile.photoUrl ? (
              <img src={profile.photoUrl} alt={profile.fullName || "Profile"} className="w-32 h-32 rounded-lg object-cover border-2 border-slate-700 shrink-0" />
            ) : (
              <div className="w-32 h-32 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                <User className="w-10 h-10" />
              </div>
            )
          )}
          <div className="flex-1 text-center sm:text-left space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{profile.fullName || "Your Full Name"}</h1>
            {profile.jobTitle && <p className="text-sm font-medium text-blue-300">{profile.jobTitle}</p>}
            {profile.shortIntro && <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">{profile.shortIntro}</p>}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 pt-2">
              {profile.includeResumeDownload !== false && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold text-white"
                  style={{ backgroundColor: accentColor }}
                >
                  <Download className="w-3.5 h-3.5" /> Download Resume
                </button>
              )}
              {socialItems.map((s) => (
                <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer" className="px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-200">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
        {profile.aboutMe && (
          <section id="cp-about" className="space-y-2 border-l-4 pl-4" style={{ borderColor: accentColor }}>
            <h2 className="text-base font-bold text-slate-900">Executive Summary</h2>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{profile.aboutMe}</p>
          </section>
        )}

        {services.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">Areas of Expertise</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                  <div className="font-bold text-sm text-slate-900">{s.title}</div>
                  {s.description && <p className="text-xs text-slate-600 mt-1">{s.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {experience.length > 0 && (
          <section id="cp-exp" className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">Career History</h2>
            <div className="space-y-3">
              {experience.map((e) => (
                <div key={e.id} className="p-4 rounded-lg border border-slate-200">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900">{e.role} — {e.companyName}</span>
                    <span className="text-xs text-slate-500 font-medium">{e.duration}</span>
                  </div>
                  {e.description && <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{e.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section id="cp-projects" className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">Key Deliverables & Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((p) => {
                const gitUrl = normalizeUrl(p.githubUrl, "github");
                const liveUrl = normalizeUrl(p.liveUrl, "website");
                return (
                  <div key={p.id} className="border border-slate-200 rounded-lg overflow-hidden flex flex-col">
                    {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="w-full h-36 object-cover border-b" />}
                    <div className="p-4 space-y-1.5 flex-1 flex flex-col">
                      <div className="font-bold text-sm text-slate-900">{p.name}</div>
                      {p.technologies && <div className="text-xs text-slate-500">{p.technologies}</div>}
                      {p.description && <p className="text-xs text-slate-600 flex-1">{p.description}</p>}
                      <div className="flex gap-3 pt-2 text-xs font-semibold">
                        {gitUrl && <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline">Repository</a>}
                        {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1" style={{ color: accentColor }}>Live <ExternalLink className="w-3 h-3" /></a>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {skillGroups.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">Core Competencies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillGroups.map((g) => (
                <div key={g.key} className="p-3.5 rounded-lg border border-slate-200">
                  <div className="font-bold text-slate-800 mb-1.5">{g.title}</div>
                  <div className="text-slate-600">{g.items.map((i) => `${i.name} (${i.level}%)`).join(" · ")}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {(education.length > 0 || certifications.length > 0 || achievements.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            {education.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-bold uppercase tracking-wider text-slate-900">Education</h3>
                {education.map((edu) => (
                  <div key={edu.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900">{edu.degree}{edu.department ? `, ${edu.department}` : ""}</div>
                    <div className="text-slate-600">{[edu.collegeName, edu.academicYear].filter(Boolean).join(" · ")}</div>
                  </div>
                ))}
              </div>
            )}
            {(certifications.length > 0 || achievements.length > 0) && (
              <div className="space-y-2">
                <h3 className="font-bold uppercase tracking-wider text-slate-900">Credentials & Honors</h3>
                {certifications.map((c) => {
                  const certUrl = normalizeUrl(c.url, "website");
                  return (
                    <div key={c.id} className="p-2.5 rounded-lg border border-slate-200">
                      {certUrl ? (
                        <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline inline-flex items-center gap-1" style={{ color: accentColor }}>
                          <span>{c.name}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-900">{c.name}</span>
                      )} — {c.issuer} {c.year}
                    </div>
                  );
                })}
                {achievements.map((a) => (
                  <div key={a.id} className="p-2.5 rounded-lg border border-slate-200">
                    <span className="font-semibold text-slate-900">{a.title}</span> {a.description ? `— ${a.description}` : ""}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {customSections.map((sec) => (
          <section key={sec.id} className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">{sec.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600 whitespace-pre-line">{sec.content}</p>
          </section>
        ))}

        <section id="cp-contact" className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <h2 className="text-base font-bold text-slate-900">{contactInfo.heading || "Contact Information"}</h2>
          {contactInfo.availability && <p className="text-xs font-semibold" style={{ color: accentColor }}>{contactInfo.availability}</p>}
          <div className="flex flex-wrap gap-5 text-xs text-slate-700 pt-1">
            {normalizeMailtoUrl(profile.email) && <a href={normalizeMailtoUrl(profile.email)} className="flex items-center gap-1.5 hover:underline"><Mail className="w-3.5 h-3.5" /> {profile.email}</a>}
            {normalizeTelUrl(profile.phone) && <a href={normalizeTelUrl(profile.phone)} className="flex items-center gap-1.5 hover:underline"><Phone className="w-3.5 h-3.5" /> {profile.phone}</a>}
            {profile.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {profile.location}</span>}
          </div>
        </section>
      </div>
    </div>
  );
}
