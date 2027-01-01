import React from "react";
import { User, Briefcase, GraduationCap, FolderGit2, Award, Trophy, Languages, Layers, Phone } from "lucide-react";
import { extractResumeFields } from "./resumeHelpers";
import { splitName } from "../../utils/helpers";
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
 * Inspired by Reference #5:
 * Deep navy sidebar with slanted royal-blue ribbon headers, circular double-ringed photo,
 * horizontal progress bars, subtle curved corner accents, and outlined circle icons in main column.
 */
export default function BlueCorporateTemplate({
  data,
  themeColor = "#0f2342",
  secondaryColor = "#1d74d6",
  fontFamily = "'Inter', sans-serif",
  fontSize = 12.2,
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
  const { first, last } = splitName(personalInfo.fullName || "YOUR NAME");
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const mainOrder = getOrderedSectionKeys(sectionOrder, [
    "summary", "education", "experience", "projects", "certifications", "achievements", "custom"
  ]);

  const SidebarRibbon = ({ icon: Icon, title }) => (
    <div
      className="flex items-center gap-2 text-white px-3.5 py-1.5 mb-3 -ml-1"
      style={{
        backgroundColor: secondaryColor,
        clipPath: "polygon(0 0, 88% 0, 100% 100%, 0% 100%)"
      }}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <h3 className="text-[11px] font-bold uppercase tracking-wider">{title}</h3>
    </div>
  );

  const MainHeading = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 mb-3">
      <span
        className="w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0"
        style={{ borderColor: secondaryColor, color: secondaryColor }}
      >
        <Icon className="w-3.5 h-3.5" />
      </span>
      <h2
        className="flex-1 text-[12.5px] font-extrabold uppercase tracking-[0.12em] pb-1 border-b-2"
        style={{ color: themeColor, borderColor: secondaryColor }}
      >
        {title}
      </h2>
    </div>
  );

  const sectionBlocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <MainHeading icon={User} title="Profile" />
        <div className="pl-10 space-y-1.5 text-[10.8px] text-slate-700 leading-relaxed">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <MainHeading icon={GraduationCap} title="Education" />
        <div className="ml-3.5 pl-6 border-l border-slate-300 space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="relative break-inside-avoid">
              <span
                className="absolute -left-[28px] top-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: secondaryColor }}
              />
              <div className="text-[10px] font-bold" style={{ color: secondaryColor }}>
                {formatRange(edu.startDate, edu.endDate, false)}
              </div>
              <div className="font-bold text-[11.5px] text-slate-900">
                {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
              </div>
              <div className="text-[10.5px] text-slate-600">
                {[edu.institution, edu.grade].filter(Boolean).join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <MainHeading icon={Briefcase} title="Experience" />
        <div className="ml-3.5 pl-6 border-l border-slate-300 space-y-3.5">
          {experiences.map((exp) => {
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="relative break-inside-avoid">
                <span
                  className="absolute -left-[28px] top-1.5 w-2 h-2 rounded-full"
                  style={{ backgroundColor: secondaryColor }}
                />
                <div className="text-[10px] font-bold" style={{ color: secondaryColor }}>
                  {formatRange(exp.startDate, exp.endDate, exp.current)}
                </div>
                <div className="font-bold text-[11.5px] uppercase text-slate-900">
                  {[exp.role, exp.company].filter(Boolean).join(" — ")}
                </div>
                {exp.location && <div className="text-[10px] text-slate-500">{exp.location}</div>}
                {bullets.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-[10.5px] text-slate-600 list-disc pl-4 leading-snug">
                    {bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="break-inside-avoid">
        <MainHeading icon={FolderGit2} title="Projects" />
        <div className="ml-3.5 pl-6 border-l border-slate-300 space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id} className="relative break-inside-avoid">
              <span
                className="absolute -left-[28px] top-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: secondaryColor }}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.5px] text-slate-900">{proj.name}</span>
                <ProjectLinks project={proj} linkColor={secondaryColor} />
              </div>
              {proj.techStack && <div className="text-[10px] font-semibold" style={{ color: secondaryColor }}>{proj.techStack}</div>}
              {proj.description && <p className="text-[10.5px] text-slate-600 mt-0.5 leading-snug">{proj.description}</p>}
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <MainHeading icon={Award} title="Certifications" />
        <div className="pl-10 space-y-1.5 text-[10.8px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={secondaryColor} />
                {cert.issuer && <span className="font-normal text-slate-600"> — {cert.issuer}</span>}
              </span>
              {cert.date && <span className="text-[10px] text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid">
        <MainHeading icon={Trophy} title="Achievements" />
        <ul className="pl-10 space-y-1.5 text-[10.8px] text-slate-700 list-disc">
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
        <MainHeading icon={Layers} title={sec.title || "Additional Section"} />
        <p className="pl-10 text-[10.8px] text-slate-700 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex relative overflow-hidden"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Left Deep Navy Sidebar */}
      <aside
        className="w-[36%] shrink-0 text-white px-6 py-7 space-y-5 relative border-r-4"
        style={{ backgroundColor: themeColor, borderColor: secondaryColor }}
      >
        {shouldShowPhoto && (
          <div className="flex justify-center pb-2">
            <div
              className="w-[144px] h-[144px] rounded-full p-1 border-2"
              style={{ borderColor: secondaryColor }}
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
            <SidebarRibbon icon={Phone} title="Contact" />
            <div className="space-y-2 text-[10.4px] text-slate-200 px-1">
              {contactEntries.map((entry) => (
                <ContactLink
                  key={entry.key}
                  entry={entry}
                  iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5 text-sky-300"
                  textClassName="leading-snug break-all"
                />
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section className="break-inside-avoid">
            <SidebarRibbon icon={Languages} title="Languages" />
            <div className="space-y-2 px-1">
              {languages.map((lang, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-[10.2px] font-semibold uppercase mb-0.5">
                    <span>{lang.name}</span>
                    {lang.level && <span className="opacity-70 font-normal normal-case">{lang.level}</span>}
                  </div>
                  <div className="h-1.5 w-full bg-white/15 rounded-xs overflow-hidden">
                    <div
                      className="h-full"
                      style={{
                        width: `${skillPercent(idx, languages.length)}%`,
                        backgroundColor: secondaryColor
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {allSkillNames.length > 0 && (
          <section className="break-inside-avoid">
            <SidebarRibbon icon={Layers} title="Skills" />
            <div className="space-y-2 px-1">
              {allSkillNames.map((sk, idx) => (
                <div key={idx}>
                  <div className="text-[10.2px] font-semibold uppercase mb-0.5">{sk}</div>
                  <div className="h-1.5 w-full bg-white/15 rounded-xs overflow-hidden">
                    <div
                      className="h-full"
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

        {/* Hobbies */}
        {hobbies.length > 0 && (
          <section className="break-inside-avoid">
            <SidebarRibbon icon={Trophy} title="Interests" />
            <div className="flex flex-wrap gap-1.5 px-1">
              {hobbies.map((h, i) => (
                <span key={i} className="text-[9.8px] px-2 py-0.5 rounded bg-white/10 text-slate-100">
                  {h}
                </span>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 px-8 py-9 space-y-5 relative">
        {/* Subtle decorative curve accent top-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="absolute top-0 right-0 w-36 h-24 pointer-events-none"
        >
          <path d="M180,0 L180,75 C130,68 95,40 70,0 Z" fill={secondaryColor} opacity="0.16" />
          <path d="M180,0 L180,45 C145,42 120,25 105,0 Z" fill={secondaryColor} opacity="0.85" />
        </svg>

        <header className="relative z-10 pb-2">
          <h1 className="text-[28px] font-extrabold uppercase tracking-wide text-slate-900 leading-tight">
            {first}{" "}
            {last && <span style={{ color: secondaryColor }}>{last}</span>}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-slate-500 mt-1">
              {personalInfo.jobTitle}
            </p>
          )}
          <div className="w-14 h-[2px] mt-2.5" style={{ backgroundColor: secondaryColor }} />
        </header>

        <div className="space-y-5 relative z-10">
          {mainOrder.map((key) => sectionBlocks[key] || null)}
        </div>

        {/* Subtle decorative curve bottom-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 90"
          className="absolute bottom-0 right-0 w-40 h-20 pointer-events-none"
        >
          <path d="M180,90 L0,90 C70,82 135,55 180,10 Z" fill={secondaryColor} opacity="0.85" />
        </svg>
      </main>
    </div>
  );
}
