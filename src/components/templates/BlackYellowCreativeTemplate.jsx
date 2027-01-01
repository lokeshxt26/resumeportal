import React from "react";
import { User, Briefcase, GraduationCap, FolderGit2, Award, Trophy, Layers } from "lucide-react";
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
 * Inspired by Reference #3:
 * Charcoal black sidebar with diagonal yellow geometric accent at top-left,
 * circular ringed photo, surname accented in yellow inside light gray name band,
 * thin vertical timeline line with yellow node dots, and bottom-right diagonal wedge.
 */
export default function BlackYellowCreativeTemplate({
  data,
  themeColor = "#242424",
  secondaryColor = "#f5b800",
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
    "summary", "experience", "projects", "skills", "certifications", "achievements", "custom"
  ]);

  const MainHeading = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-2.5 mb-2.5 relative">
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 -ml-[26px] relative z-10 border-2 border-white"
        style={{ backgroundColor: secondaryColor, color: "#1a1a1a" }}
      >
        <Icon className="w-2.5 h-2.5" />
      </span>
      <h2 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-slate-900">
        {title}
      </h2>
    </div>
  );

  const sectionBlocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid">
        <MainHeading icon={User} title="About Me" />
        <div className="space-y-1.5 text-[10.8px] text-slate-600 leading-relaxed">
          {careerObjective && <p>{careerObjective}</p>}
          {summary && <p>{summary}</p>}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <MainHeading icon={Briefcase} title="Job Experience" />
        <div className="space-y-3.5">
          {experiences.map((exp) => {
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="break-inside-avoid relative">
                <span
                  className="absolute -left-[19.5px] top-1.5 w-2 h-2 rounded-full"
                  style={{ backgroundColor: secondaryColor }}
                />
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-[11.5px] uppercase text-slate-900">{exp.role || "Position"}</span>
                  {range && <span className="text-[10px] font-semibold text-slate-500 whitespace-nowrap">{range}</span>}
                </div>
                <div className="text-[10.5px] italic text-slate-600">
                  {[exp.company, exp.location].filter(Boolean).join(" / ")}
                </div>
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
        <div className="space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid relative">
              <span
                className="absolute -left-[19.5px] top-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: secondaryColor }}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[11.5px] text-slate-900">{proj.name}</span>
                <ProjectLinks project={proj} linkColor="#92400e" />
              </div>
              {proj.techStack && <div className="text-[10px] font-semibold text-slate-500">{proj.techStack}</div>}
              {proj.description && <p className="text-[10.5px] text-slate-600 mt-0.5 leading-snug">{proj.description}</p>}
            </div>
          ))}
        </div>
      </section>
    ),
    skills: allSkillNames.length > 0 && (
      <section key="skills" className="break-inside-avoid">
        <MainHeading icon={Layers} title="Skills" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          {allSkillNames.map((sk, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-[10.5px] font-medium text-slate-800 flex-1 truncate">{sk}</span>
              <div className="w-24 h-1.5 rounded-full bg-slate-200 overflow-hidden shrink-0">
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
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <MainHeading icon={Award} title="Certifications" />
        <div className="space-y-1.5 text-[10.6px]">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor="#92400e" />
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
        <ul className="space-y-1 text-[10.5px] text-slate-700 list-disc pl-4">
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
        <MainHeading icon={Layers} title={sec.title || "Additional Info"} />
        <p className="text-[10.6px] text-slate-600 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex relative overflow-hidden"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Left Charcoal Sidebar */}
      <aside
        className="w-[34%] shrink-0 text-white relative flex flex-col"
        style={{ backgroundColor: themeColor }}
      >
        {/* Top Diagonal Geometric Accent */}
        <div
          className="absolute top-0 left-0 w-full h-[185px] pointer-events-none"
          style={{
            backgroundColor: secondaryColor,
            clipPath: "polygon(0 0, 100% 0, 0 100%)"
          }}
        />

        {/* Circular Photo */}
        {shouldShowPhoto ? (
          <div className="relative z-10 px-6 pt-9 pb-5 flex justify-center">
            <div className="w-[140px] h-[140px] rounded-full bg-white p-1.5 shadow-md">
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName || "Profile"}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="h-14" />
        )}

        {/* Sidebar Content with Vertical Accent Strip */}
        <div className="relative z-10 flex-1 pl-8 pr-6 pb-8 space-y-6">
          <span
            className="absolute left-4 top-1 bottom-6 w-[2px]"
            style={{ backgroundColor: secondaryColor }}
          />

          {/* Contact */}
          {contactEntries.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] mb-3 pb-1 border-b border-white/15">
                Contact Me
              </h3>
              <div className="space-y-2 text-[10.4px] text-slate-200">
                {contactEntries.map((entry) => (
                  <ContactLink
                    key={entry.key}
                    entry={entry}
                    iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5"
                    textClassName="leading-snug break-all"
                  />
                ))}
              </div>
            </section>
          )}

          {/* Education in Sidebar (matches Ref #3) */}
          {education.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] mb-3 pb-1 border-b border-white/15">
                Education
              </h3>
              <div className="space-y-3 text-[10.4px]">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold uppercase text-white leading-snug">{edu.institution || "Institution"}</div>
                    <div className="text-slate-300 mt-0.5">
                      {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" · ")}
                    </div>
                    <div className="text-[9.8px] mt-0.5" style={{ color: secondaryColor }}>
                      {[formatRange(edu.startDate, edu.endDate, false), edu.grade].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] mb-2.5 pb-1 border-b border-white/15">
                Languages
              </h3>
              <ul className="space-y-1 text-[10.4px] text-slate-200">
                {languages.map((l, i) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span>{l.name}</span>
                    {l.level && <span className="text-slate-400 text-[9.5px]">{l.level}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Hobbies */}
          {hobbies.length > 0 && (
            <section className="break-inside-avoid">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] mb-2 pb-1 border-b border-white/15">
                Interests
              </h3>
              <p className="text-[10.4px] text-slate-300 leading-relaxed">{hobbies.join(" · ")}</p>
            </section>
          )}
        </div>
      </aside>

      {/* Right White Content Area */}
      <main className="flex-1 flex flex-col relative pb-10">
        {/* Name Band */}
        <header className="mt-10 bg-slate-100 px-8 py-5 border-l-4" style={{ borderColor: secondaryColor }}>
          <h1 className="text-[26px] font-extrabold uppercase tracking-wider text-slate-900 leading-tight">
            {first}{" "}
            {last && <span style={{ color: secondaryColor }}>{last}</span>}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-slate-500 mt-1">
              {personalInfo.jobTitle}
            </p>
          )}
        </header>

        {/* Vertical Timeline Content */}
        <div className="ml-8 mr-7 mt-7 pl-4 border-l border-slate-300 space-y-5 flex-1 relative">
          {mainOrder.map((key) => sectionBlocks[key] || null)}
        </div>

        {/* Bottom-right geometric diagonal corner */}
        <div
          className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none"
          style={{
            backgroundColor: secondaryColor,
            clipPath: "polygon(100% 0, 0 100%, 100% 100%)"
          }}
        />
      </main>
    </div>
  );
}
