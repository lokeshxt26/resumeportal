import React from "react";
import { Download, ExternalLink, Mail, Phone, MapPin, User } from "lucide-react";
import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "../../../utils/helpers";
import { extractPortfolioFields } from "./portfolioTemplateHelpers";

export default function CreativeDesignerPortfolio({ data, accentColor = "#db2777", onDownloadResume }) {
  const {
    profile, socialItems, skillGroups, projects, education,
    experience, certifications, achievements, services, contactInfo, customSections
  } = extractPortfolioFields(data);

  return (
    <div className="w-full bg-white text-slate-900 font-sans">
      {/* Bold Split Accent Hero */}
      <section className="px-6 py-12 sm:py-16 text-white" style={{ backgroundColor: accentColor }}>
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8">
          {profile.showPhoto && (
            profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.fullName || "Profile"}
                className="w-36 h-36 rounded-3xl object-cover border-4 border-white/40 shadow-xl shrink-0"
              />
            ) : (
              <div className="w-36 h-36 rounded-3xl bg-white/15 border-2 border-dashed border-white/30 flex items-center justify-center shrink-0">
                <User className="w-12 h-12 text-white/80" />
              </div>
            )
          )}
          <div className="flex-1 text-center sm:text-left space-y-3">
            {profile.jobTitle && (
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold tracking-wide">
                {profile.jobTitle}
              </span>
            )}
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              {profile.fullName || "Your Full Name"}
            </h1>
            {profile.shortIntro && <p className="text-sm sm:text-base text-white/90 max-w-xl">{profile.shortIntro}</p>}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 pt-2">
              {profile.includeResumeDownload !== false && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-slate-900 rounded-lg text-xs font-bold shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Resume PDF
                </button>
              )}
              {socialItems.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-black/20 hover:bg-black/30 text-white text-xs font-medium"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-11">
        {profile.aboutMe && (
          <section className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h2 className="text-base font-extrabold uppercase tracking-wider" style={{ color: accentColor }}>
              About Me
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{profile.aboutMe}</p>
          </section>
        )}

        {services.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">What I Offer</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s.id} className="p-4 rounded-2xl border-2 border-slate-100 bg-white shadow-2xs">
                  <div className="font-bold text-sm text-slate-900">{s.title}</div>
                  {s.description && <p className="text-xs text-slate-600 mt-1">{s.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">Creative Showcase</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((proj) => {
                const gitUrl = normalizeUrl(proj.githubUrl, "github");
                const liveUrl = normalizeUrl(proj.liveUrl, "website");
                return (
                  <div key={proj.id} className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-white flex flex-col">
                    {proj.imageUrl && <img src={proj.imageUrl} alt={proj.name} className="w-full h-44 object-cover" />}
                    <div className="p-4 space-y-2 flex-1 flex flex-col">
                      <h3 className="font-bold text-base text-slate-900">{proj.name}</h3>
                      {proj.technologies && (
                        <div className="text-xs font-semibold" style={{ color: accentColor }}>{proj.technologies}</div>
                      )}
                      {proj.description && <p className="text-xs text-slate-600 flex-1">{proj.description}</p>}
                      <div className="flex gap-3 pt-2 text-xs font-bold">
                        {gitUrl && <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline">Repository</a>}
                        {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1" style={{ color: accentColor }}>Live Preview <ExternalLink className="w-3 h-3" /></a>}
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
            <h2 className="text-lg font-extrabold text-slate-900">Toolbox & Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillGroups.map((g) => (
                <div key={g.key} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{g.title}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <span key={item.id} className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-800">
                        {item.name} · {item.level}%
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {(experience.length > 0 || education.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-base font-extrabold text-slate-900">Experience</h2>
                {experience.map((e) => (
                  <div key={e.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="font-bold text-sm text-slate-900">{e.role}</div>
                    <div className="text-slate-500">{[e.companyName, e.duration].filter(Boolean).join(" · ")}</div>
                    {e.description && <p className="text-slate-600 mt-1">{e.description}</p>}
                  </div>
                ))}
              </section>
            )}
            {education.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-base font-extrabold text-slate-900">Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="font-bold text-sm text-slate-900">{edu.degree}{edu.department ? ` — ${edu.department}` : ""}</div>
                    <div className="text-slate-500">{[edu.collegeName, edu.academicYear].filter(Boolean).join(" · ")}</div>
                    {edu.achievements && <p className="text-slate-600 mt-1">{edu.achievements}</p>}
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {(certifications.length > 0 || achievements.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {certifications.map((c) => {
              const certUrl = normalizeUrl(c.url, "website");
              return (
                <div key={c.id} className="p-3 rounded-xl border border-slate-200">
                  {certUrl ? (
                    <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-bold hover:underline inline-flex items-center gap-1" style={{ color: accentColor }}>
                      <span>{c.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <div className="font-bold text-slate-900">{c.name}</div>
                  )}
                  <div className="text-slate-500">{[c.issuer, c.year].filter(Boolean).join(" · ")}</div>
                </div>
              );
            })}
            {achievements.map((a) => (
              <div key={a.id} className="p-3 rounded-xl border border-slate-200">
                <div className="font-bold text-slate-900">{a.title}</div>
                {a.description && <div className="text-slate-600">{a.description}</div>}
              </div>
            ))}
          </div>
        )}

        {customSections.map((sec) => (
          <section key={sec.id} className="space-y-1.5">
            <h2 className="text-base font-extrabold text-slate-900">{sec.title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 whitespace-pre-line">{sec.content}</p>
          </section>
        ))}

        <section className="p-6 rounded-2xl text-white space-y-2.5" style={{ backgroundColor: accentColor }}>
          <h2 className="text-lg font-extrabold">{contactInfo.heading || "Let's Collaborate"}</h2>
          {contactInfo.note && <p className="text-xs text-white/90">{contactInfo.note}</p>}
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            {normalizeMailtoUrl(profile.email) && <a href={normalizeMailtoUrl(profile.email)} className="flex items-center gap-1.5 underline"><Mail className="w-3.5 h-3.5" /> {profile.email}</a>}
            {normalizeTelUrl(profile.phone) && <a href={normalizeTelUrl(profile.phone)} className="flex items-center gap-1.5 hover:underline"><Phone className="w-3.5 h-3.5" /> {profile.phone}</a>}
            {profile.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {profile.location}</span>}
          </div>
        </section>
      </div>
    </div>
  );
}
