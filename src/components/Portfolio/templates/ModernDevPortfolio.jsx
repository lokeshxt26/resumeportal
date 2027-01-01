import React from "react";
import {
  Mail, Phone, MapPin, Download, ExternalLink, Code2, Briefcase,
  GraduationCap, Award, Trophy, Layers, User
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon, YoutubeIcon } from "../../icons/SocialIcons";
import { normalizeUrl, normalizeMailtoUrl, normalizeTelUrl } from "../../../utils/helpers";
import { extractPortfolioFields } from "./portfolioTemplateHelpers";

function SocialIcon({ kind }) {
  if (kind === "github") return <GithubIcon className="w-4 h-4" />;
  if (kind === "linkedin") return <LinkedinIcon className="w-4 h-4" />;
  if (kind === "instagram") return <InstagramIcon className="w-4 h-4" />;
  if (kind === "youtube") return <YoutubeIcon className="w-4 h-4" />;
  return <ExternalLink className="w-4 h-4" />;
}

export default function ModernDevPortfolio({ data, accentColor = "#2563eb", onDownloadResume }) {
  const {
    profile, socialItems, skillGroups, projects, education,
    experience, certifications, achievements, services, contactInfo, customSections
  } = extractPortfolioFields(data);

  return (
    <div className="w-full bg-slate-50 text-slate-900 font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="font-bold text-base tracking-tight text-slate-900">
          {profile.fullName || "Portfolio"}
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          {profile.aboutMe && <a href="#pf-about" className="hover:text-slate-900">About</a>}
          {skillGroups.length > 0 && <a href="#pf-skills" className="hover:text-slate-900">Skills</a>}
          {projects.length > 0 && <a href="#pf-projects" className="hover:text-slate-900">Projects</a>}
          {experience.length > 0 && <a href="#pf-exp" className="hover:text-slate-900">Experience</a>}
          <a href="#pf-contact" className="hover:text-slate-900">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 py-12 sm:py-16 bg-gradient-to-br from-white via-slate-50 to-indigo-50/40 border-b border-slate-200">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8">
          <div className="flex-1 text-center sm:text-left space-y-4">
            {profile.jobTitle && (
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: accentColor }}
              >
                {profile.jobTitle}
              </span>
            )}
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              {profile.fullName || "Your Full Name"}
            </h1>
            {profile.shortIntro && (
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                {profile.shortIntro}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              {projects.length > 0 && (
                <a
                  href="#pf-projects"
                  className="px-5 py-2.5 rounded-lg text-white text-xs font-semibold shadow-xs transition hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  View Projects
                </a>
              )}
              {profile.includeResumeDownload !== false && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>

            {socialItems.length > 0 && (
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2">
                {socialItems.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-slate-400 transition"
                  >
                    <SocialIcon kind={s.key} />
                    <span>{s.label}</span>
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
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl object-cover shadow-lg border-4 border-white shrink-0"
              />
            ) : (
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-slate-200/70 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 shrink-0">
                <User className="w-12 h-12" />
              </div>
            )
          )}
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">
        {/* About Me */}
        {profile.aboutMe && (
          <section id="pf-about" className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full" style={{ backgroundColor: accentColor }} />
              About Me
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{profile.aboutMe}</p>
          </section>
        )}

        {/* Services */}
        {services.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4" style={{ color: accentColor }} />
              Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((srv) => (
                <div key={srv.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <h3 className="font-bold text-sm text-slate-900">{srv.title}</h3>
                  {srv.description && <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{srv.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skillGroups.length > 0 && (
          <section id="pf-skills" className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full" style={{ backgroundColor: accentColor }} />
              Skills & Stack
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillGroups.map((group) => (
                <div key={group.key} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">{group.title}</h3>
                  <div className="space-y-2.5">
                    {group.items.map((item) => (
                      <div key={item.id}>
                        <div className="flex justify-between text-xs font-medium text-slate-800 mb-1">
                          <span>{item.name}</span>
                          <span className="text-slate-400">{item.level}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${item.level}%`, backgroundColor: accentColor }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section id="pf-projects" className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Code2 className="w-5 h-5" style={{ color: accentColor }} />
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((proj) => {
                const gitUrl = normalizeUrl(proj.githubUrl, "github");
                const liveUrl = normalizeUrl(proj.liveUrl, "website");
                return (
                  <div key={proj.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col">
                    {proj.imageUrl && (
                      <img src={proj.imageUrl} alt={proj.name} className="w-full h-40 object-cover border-b border-slate-100" />
                    )}
                    <div className="p-4 flex-1 flex flex-col space-y-2.5">
                      <h3 className="font-bold text-sm text-slate-900">{proj.name || "Untitled Project"}</h3>
                      {proj.technologies && (
                        <div className="flex flex-wrap gap-1">
                          {proj.technologies.split(",").map((t, i) => (
                            <span key={i} className="px-2 py-0.5 text-[11px] font-medium bg-slate-100 text-slate-700 rounded">
                              {t.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                      {proj.description && <p className="text-xs text-slate-600 leading-relaxed flex-1">{proj.description}</p>}
                      <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-xs font-semibold">
                        {gitUrl && (
                          <a href={gitUrl} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline flex items-center gap-1">
                            <GithubIcon className="w-3.5 h-3.5" /> GitHub
                          </a>
                        )}
                        {liveUrl && (
                          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1" style={{ color: accentColor }}>
                            <ExternalLink className="w-3.5 h-3.5" /> Live Demo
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

        {/* Experience & Education */}
        {(experience.length > 0 || education.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.length > 0 && (
              <section id="pf-exp" className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" style={{ color: accentColor }} />
                  Experience
                </h2>
                <div className="space-y-3">
                  {experience.map((exp) => (
                    <div key={exp.id} className="bg-white p-4 rounded-xl border border-slate-200">
                      <div className="font-bold text-sm text-slate-900">{exp.role}</div>
                      <div className="text-xs font-medium text-slate-500">{[exp.companyName, exp.duration].filter(Boolean).join(" · ")}</div>
                      {exp.description && <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {education.length > 0 && (
              <section id="pf-edu" className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" style={{ color: accentColor }} />
                  Education
                </h2>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="bg-white p-4 rounded-xl border border-slate-200">
                      <div className="font-bold text-sm text-slate-900">{edu.degree}{edu.department ? ` — ${edu.department}` : ""}</div>
                      <div className="text-xs font-medium text-slate-500">{[edu.collegeName, edu.academicYear].filter(Boolean).join(" · ")}</div>
                      {edu.achievements && <p className="text-xs text-slate-600 mt-1">{edu.achievements}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Certifications & Achievements */}
        {(certifications.length > 0 || achievements.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certifications.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4" style={{ color: accentColor }} /> Certifications
                </h2>
                {certifications.map((c) => {
                  const certUrl = normalizeUrl(c.url, "website");
                  return (
                    <div key={c.id} className="bg-white p-3 rounded-lg border border-slate-200 text-xs">
                      {certUrl ? (
                        <a href={certUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline inline-flex items-center gap-1" style={{ color: accentColor }}>
                          <span>{c.name}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <div className="font-semibold text-slate-900">{c.name}</div>
                      )}
                      <div className="text-slate-500">{[c.issuer, c.year].filter(Boolean).join(" · ")}</div>
                    </div>
                  );
                })}
              </section>
            )}
            {achievements.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Trophy className="w-4 h-4" style={{ color: accentColor }} /> Achievements
                </h2>
                {achievements.map((a) => (
                  <div key={a.id} className="bg-white p-3 rounded-lg border border-slate-200 text-xs">
                    <div className="font-semibold text-slate-900">{a.title}</div>
                    {a.description && <div className="text-slate-600 mt-0.5">{a.description}</div>}
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {/* Custom Sections */}
        {customSections.map((sec) => (
          <section key={sec.id} className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">{sec.title}</h2>
            <p className="text-sm text-slate-600 whitespace-pre-line">{sec.content}</p>
          </section>
        ))}

        {/* Contact Section */}
        <section id="pf-contact" className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{contactInfo.heading || "Get In Touch"}</h2>
            {contactInfo.availability && (
              <p className="text-xs font-semibold mt-0.5" style={{ color: accentColor }}>
                {contactInfo.availability}
              </p>
            )}
            {contactInfo.note && <p className="text-xs text-slate-600 mt-1.5">{contactInfo.note}</p>}
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-slate-700">
            {normalizeMailtoUrl(profile.email) && (
              <a href={normalizeMailtoUrl(profile.email)} className="flex items-center gap-1.5 hover:underline">
                <Mail className="w-4 h-4" style={{ color: accentColor }} /> {profile.email}
              </a>
            )}
            {normalizeTelUrl(profile.phone) && (
              <a href={normalizeTelUrl(profile.phone)} className="flex items-center gap-1.5 hover:underline">
                <Phone className="w-4 h-4" style={{ color: accentColor }} /> {profile.phone}
              </a>
            )}
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" style={{ color: accentColor }} /> {profile.location}
              </span>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
