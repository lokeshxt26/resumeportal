import React from "react";
import { User, Briefcase, GraduationCap, FolderGit2, Award, Trophy, Languages, Layers } from "lucide-react";
import { extractResumeFields } from "./resumeHelpers";
import { splitName } from "../../utils/helpers";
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
 * Inspired by Reference #4:
 * Warm espresso brown full-height sidebar with circular white-ringed photo,
 * clean white main area, and distinctive vertical dumbbell timeline indicators.
 */
export default function BrownMinimalProfessionalTemplate({
  data,
  themeColor = "#3b261d",
  secondaryColor = "#8c6d5c",
  fontFamily = "'Inter', sans-serif",
  fontSize = 12.4,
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
    "education", "experience", "projects", "certifications", "achievements", "custom"
  ]);

  const MainSectionTitle = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-2.5 mb-3.5">
      <Icon className="w-5 h-5 shrink-0" style={{ color: themeColor }} />
      <h2 className="text-[15px] font-bold tracking-tight" style={{ color: themeColor }}>
        {title}
      </h2>
    </div>
  );

  const DumbbellSpine = () => (
    <div className="flex flex-col items-center shrink-0 pt-1.5 mr-3.5">
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
      <span className="w-[1.5px] flex-1 min-h-[28px]" style={{ backgroundColor: themeColor }} />
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
    </div>
  );

  const sectionBlocks = {
    education: education.length > 0 && (
      <section key="education" className="break-inside-avoid">
        <MainSectionTitle icon={GraduationCap} title="Education" />
        <div className="space-y-4">
          {education.map((edu) => {
            const range = formatRange(edu.startDate, edu.endDate, false);
            return (
              <div key={edu.id} className="flex break-inside-avoid">
                <DumbbellSpine />
                <div className="pb-1">
                  {range && <div className="text-[11px] font-bold text-slate-900">({range})</div>}
                  <div className="text-[11.5px] font-bold uppercase tracking-wide mt-0.5" style={{ color: themeColor }}>
                    {edu.institution}
                  </div>
                  <div className="text-[11px] text-slate-700">
                    {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(" — ")}
                  </div>
                  {edu.grade && <div className="text-[10.5px] text-slate-500 mt-0.5">{edu.grade}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ),
    experience: experiences.length > 0 && (
      <section key="experience" className="break-inside-avoid">
        <MainSectionTitle icon={Briefcase} title="Professional Experience" />
        <div className="space-y-4">
          {experiences.map((exp) => {
            const range = formatRange(exp.startDate, exp.endDate, exp.current);
            const bullets = renderBullets(exp.description);
            return (
              <div key={exp.id} className="flex break-inside-avoid">
                <DumbbellSpine />
                <div className="pb-1">
                  {range && <div className="text-[11px] font-bold text-slate-900">({range})</div>}
                  <div className="text-[11.5px] font-bold uppercase tracking-wide mt-0.5" style={{ color: themeColor }}>
                    {exp.role || "Role"}
                  </div>
                  <div className="text-[11px] font-medium" style={{ color: secondaryColor }}>
                    {[exp.company, exp.location].filter(Boolean).join(" · ")}
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-1.5 space-y-1 text-[10.6px] text-slate-600 list-disc pl-4 leading-snug">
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
        <MainSectionTitle icon={FolderGit2} title="Projects" />
        <div className="space-y-3.5">
          {projects.map((proj) => (
            <div key={proj.id} className="flex break-inside-avoid">
              <DumbbellSpine />
              <div className="flex-1 min-w-0 pb-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[11.5px]" style={{ color: themeColor }}>{proj.name}</span>
                  <ProjectLinks project={proj} linkColor={secondaryColor} />
                </div>
                {proj.techStack && <div className="text-[10px] font-medium" style={{ color: secondaryColor }}>{proj.techStack}</div>}
                {proj.description && <p className="text-[10.6px] text-slate-600 mt-1 leading-snug">{proj.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    certifications: certifications.length > 0 && (
      <section key="certifications" className="break-inside-avoid">
        <MainSectionTitle icon={Award} title="Certifications" />
        <div className="space-y-1.5 text-[11px] pl-1">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between gap-2">
              <span className="font-semibold text-slate-900">
                <CertLink cert={cert} linkColor={themeColor} />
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
        <MainSectionTitle icon={Trophy} title="Achievements" />
        <ul className="space-y-1 text-[10.8px] text-slate-700 list-disc pl-6">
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
        <MainSectionTitle icon={Layers} title={sec.title || "Additional Section"} />
        <p className="text-[10.8px] text-slate-600 whitespace-pre-line leading-relaxed">{sec.content}</p>
      </section>
    ))
  };

  return (
    <div
      className="w-full bg-white text-slate-800 flex"
      style={{ fontFamily, fontSize: `${fontSize}px`, minHeight }}
    >
      {/* Warm Brown Left Sidebar */}
      <aside
        className="w-[37%] shrink-0 text-white px-7 py-9 space-y-6"
        style={{ backgroundColor: themeColor }}
      >
        {/* Circular White-Ringed Photo */}
        {shouldShowPhoto && (
          <div className="flex justify-center pb-1">
            <div className="w-[152px] h-[152px] rounded-full bg-white p-1.5 shadow-sm">
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName || "Profile"}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        )}

        {/* About Me */}
        {(careerObjective || summary) && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold flex items-center gap-2 mb-2.5">
              <User className="w-4 h-4 shrink-0" />
              <span>About Me</span>
            </h3>
            <div className="space-y-1.5 text-[10.6px] text-stone-200 leading-relaxed">
              {careerObjective && <p>{careerObjective}</p>}
              {summary && <p>{summary}</p>}
            </div>
          </section>
        )}

        {/* Contact */}
        {contactEntries.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-2.5">Contact</h3>
            <div className="space-y-2 text-[10.6px] text-stone-100">
              {contactEntries.map((entry) => (
                <ContactLink
                  key={entry.key}
                  entry={entry}
                  iconClassName="w-3.5 h-3.5 shrink-0 mt-0.5 text-stone-300"
                  textClassName="leading-snug break-all"
                />
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {allSkillNames.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-2.5">Skills</h3>
            <ul className="space-y-1 text-[10.6px] text-stone-100 list-disc pl-4">
              {allSkillNames.map((sk, i) => <li key={i}>{sk}</li>)}
            </ul>
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold flex items-center gap-2 mb-2">
              <Languages className="w-4 h-4 shrink-0" />
              <span>Languages</span>
            </h3>
            <ul className="space-y-1 text-[10.6px] text-stone-100 list-disc pl-4">
              {languages.map((l, i) => (
                <li key={i}>
                  {l.name}
                  {l.level ? <span className="text-stone-300"> ({l.level})</span> : ""}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Hobbies */}
        {hobbies.length > 0 && (
          <section className="break-inside-avoid">
            <h3 className="text-[13px] font-bold mb-2">Interests</h3>
            <p className="text-[10.6px] text-stone-200 leading-relaxed">{hobbies.join(" · ")}</p>
          </section>
        )}
      </aside>

      {/* Crisp White Right Content Area */}
      <main className="flex-1 px-9 py-10 space-y-6">
        <header className="pb-2">
          <h1 className="text-[31px] font-extrabold uppercase tracking-wide leading-tight" style={{ color: "#2b3038" }}>
            <span className="block">{first}</span>
            {last && <span className="block">{last}</span>}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[13.5px] font-medium mt-2 tracking-wide" style={{ color: secondaryColor }}>
              {personalInfo.jobTitle}
            </p>
          )}
        </header>

        <div className="space-y-6">
          {mainOrder.map((key) => sectionBlocks[key] || null)}
        </div>
      </main>
    </div>
  );
}
