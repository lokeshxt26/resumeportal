import React from "react";
import { User, Briefcase, GraduationCap, FolderGit2, Award, Trophy, Layers } from "lucide-react";
import { extractResumeFields } from "./resumeHelpers";
import {
  buildContactEntries,
  ContactLink,
  formatRange,
  renderBullets,
  ProjectLinks,
  CertLink,
  normalizeAchievement,
  getOrderedSectionKeys
} from "./templateShared";

/**
 * Inspired by Reference #1:
 * Dark slate-blue top header band, cool light-gray left sidebar, crisp white main area,
 * overlapping circular profile photo, and icon-anchored vertical timelines.
 */
export default function DarkBlueProfessionalTemplate({
  data,
  themeColor = "#273447",
  secondaryColor = "#4a6fa5",
  fontFamily = "'Inter', sans-serif",
  fontSize = 12.5,
  pageCount = 1,
  showPhoto = true,
  sectionOrder
}) {
  const {
    personalInfo, shouldShowPhoto, careerObjective, summary, experiences,
    education, technicalSkills, softSkills, skills, allSkillNames, projects,
    certifications, languages, achievements, hobbies, customSections, links
  } = extractResumeFields(data, { showPhoto, sectionOrder });

  const contactEntries = buildContactEntries(personalInfo, links);
  const minHeight = pageCount === 2 ? "2246px" : "1123px";
  const sidebarSkills = allSkillNames;
  const hasSidebarSkills = sidebarSkills.length > 0;
  const mainOrder = getOrderedSectionKeys(sectionOrder, [
    "summary", "experience", "education", "projects", "certifications", "achievements", "custom"
  ]);

  const TimelineHeading = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 mb-2.5">
      <span
        className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0 relative z-10"
        style={{ backgroundColor: themeColor }}
      >
        <Icon className="w-3.5 h-3.5" />
      </span>
      <h2
        className="flex-1 text-[12px] font-bold uppercase tracking-[0.14em] pb-1 border-b"
        style={{ color: themeColor, borderColor: "#d1d5db" }}
      >
        {title}
      </h2>
    </div>
  );

  const sectionBlocks = {
    summary: (careerObjective || summary) && (
      <section key="summary" className="break-inside-avoid relative">
        <TimelineHeading icon={User} title="Profile" />
        <div className="ml-[11px] pl-6 border-l border-slate-300 space-y-1.5 pb-1">
          {careerObjective && (
            <p className="text-[11px] text-slate-700 leading-relaxed">
              <strong style={{ color: themeColor }}>Objective: </strong>
              {careerObjective}
            </p>
          )}
          {summary && <p className="text-[11px] text-slate-700 leading-relaxed">{summary}</p>}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid relative">
        <TimelineHeading icon={Briefcase} title="Work Experience" />
        <div className="ml-[11px] pl-6 border-l border-slate-300 space-y-3.5 pb-1">
          {experiences.map((exp) => {
            const bullets = renderBullets(exp.description);
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            return (
              <div key={exp.id} className="relative break-inside-avoid">
                <span
                  className="absolute -left-[28.5px] top-1.5 w-2 h-2 rounded-full bg-white border-2"
                  style={{ borderColor: secondaryColor }}
                />
                <div className="flex justify-between items-baseline gap-3">
                  <div className="font-bold text-[12px] text-slate-900">{exp.company || "Company"}</div>
                  {range && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide whitespace-nowrap" style={{ color: secondaryColor }}>
                      {range}
                    </span>
                  )}
                </div>
                <div className="text-[11px] font-medium text-slate-600">
                  {[exp.role, exp.location].filter(Boolean).join(" | ")}
                </div>
                {bullets.length > 0 && (
                  <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[10.8px] text-slate-700 leading-snug">
                    {bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid relative">
        <TimelineHeading icon={GraduationCap} title="Education" />
        <div className="ml-[11px] pl-6 border-l border-slate-300 space-y-3 pb-1">
          {education.map((edu) => {
            const range = formatRange(edu.startDate, edu.endDate, false);
            return (
              <div key={edu.id} className="relative break-inside-avoid">
                <span
                  className="absolute -left-[28.5px] top-1.5 w-2 h-2 rounded-full bg-white border-2"
                  style={{ borderColor: secondaryColor }}
                />
                <div className="flex justify-between items-baseline gap-3">
                  <div className="font-bold text-[11.8px] text-slate-900">
                    {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ") || "Degree"}
                  </div>
                  {range && (
                    <span className="text-[10px] font-semibold whitespace-nowrap" style={{ color: secondaryColor }}>
                      {range}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-600">{edu.institution}</div>
                {edu.grade && (
                  <div className="text-[10.5px] font-semibold text-slate-700 mt-0.5">{edu.grade}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    projects: projects.length > 0 && (
      <section key="projects" className="break-inside-avoid relative">
        <TimelineHeading icon={FolderGit2} title="Projects" />
        <div className="ml-[11px] pl-6 border-l border-slate-300 space-y-3 pb-1">
          {projects.map((proj) => (
            <div key={proj.id} className="relative break-inside-avoid">
              <span
                className="absolute -left-[28.5px] top-1.5 w-2 h-2 rounded-full bg-white border-2"
                style={{ borderColor: secondaryColor }}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-bold text-[11.5px] text-slate-900">{proj.name}</div>
                <ProjectLinks project={proj} linkColor={secondaryColor} />
              </div>
              {proj.techStack && (
                <div className="text-[10px] font-medium mt-0.5" style={{ color: secondaryColor }}>
                  {proj.techStack}
                </div>
              )}
              {proj.description && (
                <p className="text-[10.8px] text-slate-700 leading-snug mt-0.5">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid relative">
        <TimelineHeading icon={Award} title="Certifications" />
        <div className="ml-[11px] pl-6 border-l border-slate-300 space-y-2 pb-1">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between items-baseline gap-2 text-[11px]">
              <div>
                <span className="font-semibold text-slate-900"><CertLink cert={cert} linkColor={secondaryColor} /></span>
                {cert.issuer && <span className="text-slate-600"> — {cert.issuer}</span>}
              </div>
              {cert.date && <span className="text-[10px] text-slate-500 whitespace-nowrap">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    achievements: achievements.length > 0 && (
      <section key="achievements" className="break-inside-avoid relative">
        <TimelineHeading icon={Trophy} title="Achievements" />
        <div className="ml-[11px] pl-6 border-l border-slate-300 space-y-1.5 pb-1">
          {achievements.map((raw, idx) => {
            const ach = normalizeAchievement(raw);
            return (
              <div key={idx} className="text-[11px] text-slate-700">
                <strong className="text-slate-900">{ach.title}</strong>
                {ach.description && <span> — {ach.description}</span>}
              </div>
            );
          })}
        </div>
      </section>
    ),
    custom: customSections.map((sec) => (
      <section key={sec.id} className="break-inside-avoid relative">
        <TimelineHeading icon={Layers} title={sec.title || "Additional Section"} />
        <div className="ml-[11px] pl-6 border-l border-slate-300 text-[11px] text-slate-700 leading-relaxed whitespace-pre-line pb-1">
          {sec.content}
        </div>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex flex-col relative"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Top Dark Blue Header Band */}
      <header
        className="w-full flex items-center text-white relative z-10"
        style={{ backgroundColor: themeColor, minHeight: "136px" }}
      >
        <div className="w-[33%] shrink-0" />
        <div className="flex-1 px-8 py-6">
          <h1 className="text-[28px] font-extrabold tracking-wide uppercase leading-tight">
            {personalInfo.fullName || "YOUR FULL NAME"}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[12.5px] font-medium tracking-[0.2em] uppercase mt-1.5 text-slate-200">
              {personalInfo.jobTitle}
            </p>
          )}
        </div>
      </header>

      {/* Body Columns */}
      <div className="flex flex-1">
        {/* Left Light Gray Sidebar */}
        <aside className="w-[33%] shrink-0 bg-[#eceff2] px-6 pb-8 pt-4 relative border-r border-slate-200/80 space-y-6">
          {/* Overlapping Circular Photo */}
          {shouldShowPhoto && (
            <div className="-mt-[114px] mb-5 flex justify-center relative z-20">
              <div className="w-[144px] h-[144px] rounded-full bg-white p-1.5 shadow-sm">
                <img
                  src={personalInfo.photoUrl}
                  alt={personalInfo.fullName || "Profile"}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Contact */}
          {contactEntries.length > 0 && (
            <section className="break-inside-avoid">
              <h3
                className="text-[11.5px] font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b"
                style={{ color: themeColor, borderColor: "#b8c0cc" }}
              >
                Contact
              </h3>
              <div className="space-y-2 text-[10.8px] text-slate-700">
                {contactEntries.map((entry) => (
                  <ContactLink
                    key={entry.key}
                    entry={entry}
                    iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5"
                    className="items-start"
                    textClassName="leading-snug break-all"
                  />
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {hasSidebarSkills && (
            <section className="break-inside-avoid">
              <h3
                className="text-[11.5px] font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b"
                style={{ color: themeColor, borderColor: "#b8c0cc" }}
              >
                Skills
              </h3>
              {technicalSkills.length > 0 && (
                <div className="mb-2.5">
                  {softSkills.length > 0 && (
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-1">Technical</div>
                  )}
                  <ul className="space-y-1 text-[10.8px] text-slate-700 list-disc pl-4">
                    {technicalSkills.map((sk, i) => <li key={i}>{sk}</li>)}
                  </ul>
                </div>
              )}
              {skills.map((grp) => (
                <div key={grp.id || grp.category} className="mb-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-1">{grp.category}</div>
                  <ul className="space-y-1 text-[10.8px] text-slate-700 list-disc pl-4">
                    {(grp.items || []).map((sk, i) => <li key={i}>{sk}</li>)}
                  </ul>
                </div>
              ))}
              {softSkills.length > 0 && (
                <div>
                  {technicalSkills.length > 0 && (
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-1">Core</div>
                  )}
                  <ul className="space-y-1 text-[10.8px] text-slate-700 list-disc pl-4">
                    {softSkills.map((sk, i) => <li key={i}>{sk}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section className="break-inside-avoid">
              <h3
                className="text-[11.5px] font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b"
                style={{ color: themeColor, borderColor: "#b8c0cc" }}
              >
                Languages
              </h3>
              <ul className="space-y-1 text-[10.8px] text-slate-700 list-disc pl-4">
                {languages.map((lang, idx) => (
                  <li key={idx}>
                    <span className="font-medium text-slate-800">{lang.name}</span>
                    {lang.level && <span className="text-slate-500"> ({lang.level})</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Hobbies */}
          {hobbies.length > 0 && (
            <section className="break-inside-avoid">
              <h3
                className="text-[11.5px] font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b"
                style={{ color: themeColor, borderColor: "#b8c0cc" }}
              >
                Interests
              </h3>
              <ul className="space-y-1 text-[10.8px] text-slate-700 list-disc pl-4">
                {hobbies.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </section>
          )}
        </aside>

        {/* Main White Content Column */}
        <main className="flex-1 px-8 py-7 space-y-5">
          {mainOrder.map((key) => sectionBlocks[key] || null)}
        </main>
      </div>
    </div>
  );
}
