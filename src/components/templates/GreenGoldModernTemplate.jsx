import React from "react";
import { User, Briefcase, GraduationCap, FolderGit2, Award, Trophy, Layers } from "lucide-react";
import { extractResumeFields } from "./resumeHelpers";
import {
  buildContactEntries,
  ContactLink,
  formatRange,
  renderBullets,
  skillPercent,
  ProjectLinks,
  CertLink,
  normalizeAchievement,
  getOrderedSectionKeys
} from "./templateShared";

/**
 * Inspired by Reference #2:
 * Deep forest green full-height sidebar with gold bar accents, circular gold-ringed photo,
 * warm golden pill-shaped section headings with icons, and golden pill date/institution badges.
 */
export default function GreenGoldModernTemplate({
  data,
  themeColor = "#0a4f44",
  secondaryColor = "#e0a53a",
  fontFamily = "'Poppins', 'Inter', sans-serif",
  fontSize = 12.5,
  pageCount = 1,
  showPhoto = true,
  sectionOrder
}) {
  const {
    personalInfo, shouldShowPhoto, careerObjective, summary, experiences,
    education, allSkillNames, projects, certifications, languages,
    achievements, hobbies, customSections, links
  } = extractResumeFields(data, { showPhoto, sectionOrder });

  const contactEntries = buildContactEntries(personalInfo, links);
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const mainOrder = getOrderedSectionKeys(sectionOrder, [
    "summary", "education", "experience", "projects", "certifications", "achievements", "custom"
  ]);

  const PillHeader = ({ icon: Icon, title }) => (
    <div
      className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-3.5 shadow-2xs"
      style={{ backgroundColor: secondaryColor, color: "#142420" }}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <h2 className="text-[12.5px] font-bold tracking-wide">{title}</h2>
    </div>
  );

  const sectionBlocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <PillHeader icon={User} title="Profile Summary" />
        <div className="pl-5 space-y-1.5 text-[11px] text-slate-700 leading-relaxed">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <PillHeader icon={GraduationCap} title="Education Background" />
        <div className="space-y-3.5 pl-1">
          {education.map((edu) => {
            const range = formatRange(edu.startDate, edu.endDate, false);
            return (
              <div key={edu.id} className="flex gap-3 break-inside-avoid">
                <span className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: secondaryColor }} />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[12px] text-slate-900">
                    {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" in ") || "Degree"}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                    {range && <span className="text-[10.5px] font-semibold text-slate-600">{range}</span>}
                    {edu.institution && (
                      <span
                        className="text-[9.5px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: secondaryColor, color: "#142420" }}
                      >
                        {edu.institution}
                      </span>
                    )}
                  </div>
                  {edu.grade && <p className="text-[10.5px] text-slate-600 mt-1">Grade: {edu.grade}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <PillHeader icon={Briefcase} title="Work Experience" />
        <div className="space-y-3.5 pl-1">
          {experiences.map((exp) => {
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="flex gap-3 break-inside-avoid">
                <span className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: secondaryColor }} />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[12px] text-slate-900">{exp.role || "Role"}</div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                    {range && <span className="text-[10.5px] font-semibold text-slate-600">{range}</span>}
                    {exp.company && (
                      <span
                        className="text-[9.5px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: secondaryColor, color: "#142420" }}
                      >
                        {exp.company}
                      </span>
                    )}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-1.5 space-y-1 text-[10.6px] text-slate-600 leading-snug list-disc pl-4">
                      {bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="break-inside-avoid">
        <PillHeader icon={FolderGit2} title="Key Projects" />
        <div className="space-y-3 pl-1">
          {projects.map((proj) => (
            <div key={proj.id} className="flex gap-3 break-inside-avoid">
              <span className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: secondaryColor }} />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[11.8px] text-slate-900">{proj.name}</span>
                  <ProjectLinks project={proj} linkColor={themeColor} />
                </div>
                {proj.techStack && (
                  <div className="text-[10px] font-semibold mt-0.5" style={{ color: themeColor }}>
                    {proj.techStack}
                  </div>
                )}
                {proj.description && <p className="text-[10.6px] text-slate-600 mt-1 leading-snug">{proj.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <PillHeader icon={Award} title="Certifications" />
        <div className="space-y-1.5 pl-4 text-[11px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={themeColor} />
                {cert.issuer && <span className="font-normal text-slate-600"> · {cert.issuer}</span>}
              </span>
              {cert.date && <span className="text-[10px] text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid">
        <PillHeader icon={Trophy} title="Achievements" />
        <ul className="space-y-1.5 pl-6 list-disc text-[10.8px] text-slate-700">
          {achievements.map((raw, i) => {
            const ach = normalizeAchievement(raw);
            return (
              <li key={i}>
                <strong className="text-slate-900">{ach.title}</strong>
                {ach.description ? ` — ${ach.description}` : ""}
              </li>
            );
          })}
        </ul>
      </section>
    ),
    custom: customSections.map((sec) => (
      <section key={sec.id} className="break-inside-avoid">
        <PillHeader icon={Layers} title={sec.title || "Additional Section"} />
        <p className="pl-5 text-[10.8px] text-slate-700 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex relative"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Left Deep Green Sidebar */}
      <aside
        className="w-[36%] shrink-0 text-white px-7 py-8 space-y-6 relative"
        style={{ backgroundColor: themeColor }}
      >
        {/* Vertical gold decorative pill strip */}
        <span
          className="absolute top-0 left-5 w-2 h-24 rounded-b-full"
          style={{ backgroundColor: secondaryColor }}
        />

        {/* Circular Gold-Framed Photo */}
        {shouldShowPhoto && (
          <div className="flex justify-center pt-3 pb-1">
            <div
              className="w-[156px] h-[156px] rounded-full p-[5px]"
              style={{ backgroundColor: secondaryColor }}
            >
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName || "Profile"}
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
          </div>
        )}

        {/* Contact */}
        {contactEntries.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-3 flex items-center gap-2" style={{ color: secondaryColor }}>
              <User className="w-4 h-4" />
              <span>Contact</span>
            </h3>
            <div className="space-y-2.5 text-[10.8px] text-emerald-50">
              {contactEntries.map((entry) => (
                <ContactLink
                  key={entry.key}
                  entry={entry}
                  iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#f2c86c]"
                  textClassName="leading-snug break-all"
                />
              ))}
            </div>
          </section>
        )}

        {/* Skills with Gold Progress Bars */}
        {allSkillNames.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-3" style={{ color: secondaryColor }}>
              Skills
            </h3>
            <div className="space-y-2.5">
              {allSkillNames.map((sk, idx) => (
                <div key={idx}>
                  <div className="text-[10.8px] font-medium text-white mb-1">{sk}</div>
                  <div className="w-full h-1.5 rounded-full bg-white/15 border border-white/20 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${skillPercent(idx, allSkillNames.length)}%`,
                        backgroundColor: secondaryColor
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-2.5" style={{ color: secondaryColor }}>
              Languages
            </h3>
            <ul className="space-y-1 text-[10.8px] text-emerald-50">
              {languages.map((lang, i) => (
                <li key={i} className="flex justify-between gap-2">
                  <span>{lang.name}</span>
                  {lang.level && <span className="opacity-75 text-[10px]">{lang.level}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Hobbies */}
        {hobbies.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-2" style={{ color: secondaryColor }}>
              Interests
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {hobbies.map((h, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-emerald-50">
                  {h}
                </span>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Right Crisp White Main Area */}
      <main className="flex-1 px-8 py-9 relative space-y-6">
        <span
          className="absolute top-6 right-5 w-1.5 h-8 rounded-full"
          style={{ backgroundColor: secondaryColor }}
        />

        {/* Name Block */}
        <header className="pb-2">
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight" style={{ color: "#111b27" }}>
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[14px] font-medium text-slate-600 mt-1.5 tracking-wide">
              {personalInfo.jobTitle}
            </p>
          )}
        </header>

        <div className="space-y-5">
          {mainOrder.map((key) => sectionBlocks[key] || null)}
        </div>

        <span
          className="absolute bottom-0 right-5 w-2 h-16 rounded-t-full"
          style={{ backgroundColor: secondaryColor }}
        />
      </main>
    </div>
  );
}
