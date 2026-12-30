import React, { useState } from "react";
import {
  User, FileText, Briefcase, GraduationCap,
  Sparkles, Code, Award, Globe, Trophy, Layers
} from "lucide-react";
import PersonalInfoEditor from "./PersonalInfoEditor";
import SummaryEditor from "./SummaryEditor";
import ExperienceEditor from "./ExperienceEditor";
import EducationEditor from "./EducationEditor";
import SkillsEditor from "./SkillsEditor";
import ProjectsEditor from "./ProjectsEditor";
import CertificationsEditor from "./CertificationsEditor";
import LanguagesEditor from "./LanguagesEditor";
import AchievementsHobbiesEditor from "./AchievementsHobbiesEditor";
import CustomSectionsEditor from "./CustomSectionsEditor";

export default function EditorTabs({ resumeData, setResumeData }) {
  const [activeTab, setActiveTab] = useState("personal");

  const skillCount =
    (resumeData?.technicalSkills?.length || 0) +
    (resumeData?.softSkills?.length || 0) +
    (resumeData?.skills?.length || 0);

  const achHobbyCount =
    (resumeData?.achievements?.length || 0) +
    (resumeData?.hobbies?.length || 0);

  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "summary", label: "Objective & Summary", icon: FileText },
    { id: "skills", label: "Skills", icon: Sparkles, count: skillCount },
    { id: "experience", label: "Experience", icon: Briefcase, count: resumeData?.experiences?.length || 0 },
    { id: "education", label: "Education", icon: GraduationCap, count: resumeData?.education?.length || 0 },
    { id: "projects", label: "Projects", icon: Code, count: resumeData?.projects?.length || 0 },
    { id: "certifications", label: "Certifications", icon: Award, count: resumeData?.certifications?.length || 0 },
    { id: "languages", label: "Languages", icon: Globe, count: resumeData?.languages?.length || 0 },
    { id: "achievements", label: "Achievements & Hobbies", icon: Trophy, count: achHobbyCount },
    { id: "custom", label: "Custom", icon: Layers, count: resumeData?.customSections?.length || 0 }
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Horizontal Scrollable Tabs */}
      <div className="flex items-center gap-1 p-2 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition select-none ${
                isActive
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-2xs border border-slate-200 dark:border-slate-700"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-slate-800/60"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`} />
              <span>{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span
                  className={`px-1.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Form Body */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto lg:max-h-[calc(100vh-180px)]">
        {activeTab === "personal" && (
          <PersonalInfoEditor
            personalInfo={resumeData.personalInfo || {}}
            onChange={(val) => setResumeData({ ...resumeData, personalInfo: val })}
          />
        )}

        {activeTab === "summary" && (
          <SummaryEditor
            careerObjective={resumeData.careerObjective || ""}
            summary={resumeData.summary || ""}
            onChangeObjective={(val) => setResumeData({ ...resumeData, careerObjective: val })}
            onChangeSummary={(val) => setResumeData({ ...resumeData, summary: val })}
          />
        )}

        {activeTab === "skills" && (
          <SkillsEditor
            technicalSkills={resumeData.technicalSkills || []}
            softSkills={resumeData.softSkills || []}
            skills={resumeData.skills || []}
            onChangeTechnical={(val) => setResumeData({ ...resumeData, technicalSkills: val })}
            onChangeSoft={(val) => setResumeData({ ...resumeData, softSkills: val })}
            onChangeCategories={(val) => setResumeData({ ...resumeData, skills: val })}
          />
        )}

        {activeTab === "experience" && (
          <ExperienceEditor
            experiences={resumeData.experiences || []}
            onChange={(val) => setResumeData({ ...resumeData, experiences: val })}
          />
        )}

        {activeTab === "education" && (
          <EducationEditor
            education={resumeData.education || []}
            onChange={(val) => setResumeData({ ...resumeData, education: val })}
          />
        )}

        {activeTab === "projects" && (
          <ProjectsEditor
            projects={resumeData.projects || []}
            onChange={(val) => setResumeData({ ...resumeData, projects: val })}
          />
        )}

        {activeTab === "certifications" && (
          <CertificationsEditor
            certifications={resumeData.certifications || []}
            onChange={(val) => setResumeData({ ...resumeData, certifications: val })}
          />
        )}

        {activeTab === "languages" && (
          <LanguagesEditor
            languages={resumeData.languages || []}
            onChange={(val) => setResumeData({ ...resumeData, languages: val })}
          />
        )}

        {activeTab === "achievements" && (
          <AchievementsHobbiesEditor
            achievements={resumeData.achievements || []}
            hobbies={resumeData.hobbies || []}
            onChangeAchievements={(val) => setResumeData({ ...resumeData, achievements: val })}
            onChangeHobbies={(val) => setResumeData({ ...resumeData, hobbies: val })}
          />
        )}

        {activeTab === "custom" && (
          <CustomSectionsEditor
            customSections={resumeData.customSections || []}
            onChange={(val) => setResumeData({ ...resumeData, customSections: val })}
          />
        )}
      </div>
    </div>
  );
}
