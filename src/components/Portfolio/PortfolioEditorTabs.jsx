import React, { useState } from "react";
import {
  User, Share2, Cpu, Code2, GraduationCap, Briefcase,
  Layers, Plus, Trash2, Upload, Image as ImageIcon, Eye, EyeOff, Mail
} from "lucide-react";

const SKILL_GROUPS = [
  { key: "technicalSkills", label: "Technical Skills", placeholder: "e.g. System Design, REST APIs" },
  { key: "programmingLanguages", label: "Programming Languages", placeholder: "e.g. JavaScript, Python, Java" },
  { key: "frameworks", label: "Frameworks & Libraries", placeholder: "e.g. React, Node.js, Next.js" },
  { key: "tools", label: "Tools & Platforms", placeholder: "e.g. Git, Docker, AWS" },
  { key: "softSkills", label: "Soft Skills", placeholder: "e.g. Problem Solving, Leadership" }
];

export default function PortfolioEditorTabs({ portfolioData, setPortfolioData }) {
  const [activeTab, setActiveTab] = useState("profile");
  const [skillDrafts, setSkillDrafts] = useState({});

  const profile = portfolioData.personalProfile || {};
  const social = portfolioData.socialLinks || {};
  const skills = portfolioData.skills || {};
  const projects = portfolioData.projects || [];
  const education = portfolioData.education || [];
  const experience = portfolioData.experience || [];
  const certifications = portfolioData.certifications || [];
  const achievements = portfolioData.achievements || [];
  const services = portfolioData.services || [];
  const contactInfo = portfolioData.contactInfo || {};
  const customSections = portfolioData.customSections || [];

  const updateProfile = (field, val) => {
    setPortfolioData({
      ...portfolioData,
      personalProfile: { ...profile, [field]: val }
    });
  };

  const updateSocial = (field, val) => {
    setPortfolioData({
      ...portfolioData,
      socialLinks: { ...social, [field]: val }
    });
  };

  const handleImageUpload = (file, onDone) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => onDone(ev.target?.result || "");
    reader.readAsDataURL(file);
  };

  const addSkill = (groupKey) => {
    const draft = skillDrafts[groupKey] || { name: "", level: 85 };
    if (!draft.name.trim()) return;
    const current = Array.isArray(skills[groupKey]) ? skills[groupKey] : [];
    const newItem = {
      id: `psk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: draft.name.trim(),
      level: Number(draft.level) || 85
    };
    setPortfolioData({
      ...portfolioData,
      skills: { ...skills, [groupKey]: [...current, newItem] }
    });
    setSkillDrafts({ ...skillDrafts, [groupKey]: { name: "", level: 85 } });
  };

  const updateSkillLevel = (groupKey, id, level) => {
    const current = Array.isArray(skills[groupKey]) ? skills[groupKey] : [];
    setPortfolioData({
      ...portfolioData,
      skills: {
        ...skills,
        [groupKey]: current.map((s) => (s.id === id ? { ...s, level: Number(level) } : s))
      }
    });
  };

  const removeSkill = (groupKey, id) => {
    const current = Array.isArray(skills[groupKey]) ? skills[groupKey] : [];
    setPortfolioData({
      ...portfolioData,
      skills: { ...skills, [groupKey]: current.filter((s) => s.id !== id) }
    });
  };

  const totalSkills = SKILL_GROUPS.reduce(
    (sum, g) => sum + (Array.isArray(skills[g.key]) ? skills[g.key].length : 0),
    0
  );

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "social", label: "Social Links", icon: Share2 },
    { id: "skills", label: "Skills", icon: Cpu, count: totalSkills },
    { id: "projects", label: "Projects", icon: Code2, count: projects.length },
    { id: "experience", label: "Experience", icon: Briefcase, count: experience.length },
    { id: "education", label: "Education", icon: GraduationCap, count: education.length },
    {
      id: "additional",
      label: "More & Contact",
      icon: Layers,
      count: certifications.length + achievements.length + services.length + customSections.length
    }
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Scrollable Tab Bar */}
      <div className="flex items-center gap-1 p-2 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                active
                  ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-2xs border border-slate-200 dark:border-slate-700"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-slate-800/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className="px-1.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Form Panel */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto lg:max-h-[calc(100vh-195px)] space-y-5">
        {activeTab === "profile" && (
          <div className="space-y-5">
            {/* Profile Picture Upload */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-indigo-600" />
                  Profile Picture
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Included in exported ZIP</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt="Profile"
                    className="w-20 h-20 rounded-full object-cover border-2 border-indigo-600 shrink-0"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-400 shrink-0">
                    <User className="w-8 h-8" />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
                  <input
                    id="portfolio-photo-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (url) =>
                        setPortfolioData({
                          ...portfolioData,
                          personalProfile: { ...profile, photoUrl: url, showPhoto: true }
                        })
                      )
                    }
                  />
                  <label
                    htmlFor="portfolio-photo-upload"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer transition"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload Photo
                  </label>
                  {profile.photoUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => updateProfile("showPhoto", !profile.showPhoto)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                      >
                        {profile.showPhoto ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {profile.showPhoto ? "Shown" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => updateProfile("photoUrl", "")}
                        className="px-2.5 py-2 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        Remove
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={profile.fullName || ""}
                  onChange={(e) => updateProfile("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  className="app-input w-full px-3 py-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Professional Title *
                </label>
                <input
                  type="text"
                  value={profile.jobTitle || ""}
                  onChange={(e) => updateProfile("jobTitle", e.target.value)}
                  placeholder="e.g. Full-Stack Developer"
                  className="app-input w-full px-3 py-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={profile.email || ""}
                  onChange={(e) => updateProfile("email", e.target.value)}
                  placeholder="you@domain.com"
                  className="app-input w-full px-3 py-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={profile.phone || ""}
                  onChange={(e) => updateProfile("phone", e.target.value)}
                  placeholder="+1 000 000 0000"
                  className="app-input w-full px-3 py-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={profile.location || ""}
                  onChange={(e) => updateProfile("location", e.target.value)}
                  placeholder="City, Country"
                  className="app-input w-full px-3 py-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Short Introduction (Hero Tagline)
              </label>
              <textarea
                rows={2}
                value={profile.shortIntro || ""}
                onChange={(e) => updateProfile("shortIntro", e.target.value)}
                placeholder="Write a concise 1–2 sentence introduction shown at the top of your portfolio..."
                className="app-input w-full p-3 text-base sm:text-sm rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                About Me
              </label>
              <textarea
                rows={4}
                value={profile.aboutMe || ""}
                onChange={(e) => updateProfile("aboutMe", e.target.value)}
                placeholder="Tell visitors about your background, expertise, and what drives your work..."
                className="app-input w-full p-3 text-base sm:text-sm rounded-lg leading-relaxed"
              />
            </div>

            <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-indigo-50/60 dark:bg-indigo-950/30 cursor-pointer">
              <input
                type="checkbox"
                checked={profile.includeResumeDownload !== false}
                onChange={(e) => updateProfile("includeResumeDownload", e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <div className="text-xs">
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  Show "Download Resume" Button on Portfolio
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  Connects your Resume Builder data and generates a printable resume page inside the exported ZIP.
                </div>
              </div>
            </label>
          </div>
        )}

        {activeTab === "social" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={social.github || ""}
                  onChange={(e) => updateSocial("github", e.target.value)}
                  placeholder="https://github.com/username"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={social.linkedin || ""}
                  onChange={(e) => updateSocial("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Instagram URL</label>
                <input
                  type="text"
                  value={social.instagram || ""}
                  onChange={(e) => updateSocial("instagram", e.target.value)}
                  placeholder="https://instagram.com/username"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">YouTube Channel URL</label>
                <input
                  type="text"
                  value={social.youtube || ""}
                  onChange={(e) => updateSocial("youtube", e.target.value)}
                  placeholder="https://youtube.com/@channel"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Other Social Media Links
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    updateSocial("otherLinks", [
                      ...(social.otherLinks || []),
                      { id: "soc-" + Date.now(), label: "", url: "" }
                    ])
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Link
                </button>
              </div>

              {(social.otherLinks || []).map((link) => (
                <div key={link.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                  <input
                    type="text"
                    value={link.label || ""}
                    onChange={(e) =>
                      updateSocial(
                        "otherLinks",
                        social.otherLinks.map((l) => (l.id === link.id ? { ...l, label: e.target.value } : l))
                      )
                    }
                    placeholder="Platform (e.g. X, Dribbble)"
                    className="app-input sm:col-span-4 px-2.5 py-1.5 text-xs rounded-lg"
                  />
                  <input
                    type="text"
                    value={link.url || ""}
                    onChange={(e) =>
                      updateSocial(
                        "otherLinks",
                        social.otherLinks.map((l) => (l.id === link.id ? { ...l, url: e.target.value } : l))
                      )
                    }
                    placeholder="https://..."
                    className="app-input sm:col-span-7 px-2.5 py-1.5 text-xs rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateSocial(
                        "otherLinks",
                        social.otherLinks.filter((l) => l.id !== link.id)
                      )
                    }
                    className="sm:col-span-1 text-slate-400 hover:text-red-600 p-1.5 justify-self-end"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-4">
            {SKILL_GROUPS.map((group) => {
              const list = Array.isArray(skills[group.key]) ? skills[group.key] : [];
              const draft = skillDrafts[group.key] || { name: "", level: 85 };

              return (
                <div
                  key={group.key}
                  className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                      {group.label}
                    </h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{list.length} items</span>
                  </div>

                  {list.length > 0 && (
                    <div className="space-y-2">
                      {list.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 min-w-[110px] truncate">
                            {item.name}
                          </span>
                          <input
                            type="range"
                            min={20}
                            max={100}
                            step={5}
                            value={item.level || 85}
                            onChange={(e) => updateSkillLevel(group.key, item.id, e.target.value)}
                            className="flex-1 accent-indigo-600"
                          />
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-9 text-right">
                            {item.level || 85}%
                          </span>
                          <button
                            type="button"
                            onClick={() => removeSkill(group.key, item.id)}
                            className="text-slate-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={draft.name}
                      onChange={(e) =>
                        setSkillDrafts({ ...skillDrafts, [group.key]: { ...draft, name: e.target.value } })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill(group.key);
                        }
                      }}
                      placeholder={group.placeholder}
                      className="app-input flex-1 px-3 py-2 text-base sm:text-sm rounded-lg"
                    />
                    <div className="flex items-center gap-2">
                      <select
                        value={draft.level}
                        onChange={(e) =>
                          setSkillDrafts({ ...skillDrafts, [group.key]: { ...draft, level: Number(e.target.value) } })
                        }
                        className="app-input px-2.5 py-2 text-xs rounded-lg"
                        title="Proficiency indicator"
                      >
                        <option value={95}>Expert (95%)</option>
                        <option value={85}>Advanced (85%)</option>
                        <option value={75}>Proficient (75%)</option>
                        <option value={60}>Intermediate (60%)</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => addSkill(group.key)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showcase projects with descriptions, technologies, images, and clickable links.
              </p>
              <button
                type="button"
                onClick={() =>
                  setPortfolioData({
                    ...portfolioData,
                    projects: [
                      ...projects,
                      {
                        id: "pproj-" + Date.now(),
                        name: "",
                        description: "",
                        technologies: "",
                        imageUrl: "",
                        githubUrl: "",
                        liveUrl: ""
                      }
                    ]
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            {projects.map((proj, idx) => (
              <div key={proj.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Project #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPortfolioData({
                        ...portfolioData,
                        projects: projects.filter((p) => p.id !== proj.id)
                      })
                    }
                    className="text-slate-400 hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={proj.name || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        projects: projects.map((p) => (p.id === proj.id ? { ...p, name: e.target.value } : p))
                      })
                    }
                    placeholder="Project Name *"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={proj.technologies || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        projects: projects.map((p) =>
                          p.id === proj.id ? { ...p, technologies: e.target.value } : p
                        )
                      })
                    }
                    placeholder="Technologies Used (comma separated)"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={proj.githubUrl || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        projects: projects.map((p) => (p.id === proj.id ? { ...p, githubUrl: e.target.value } : p))
                      })
                    }
                    placeholder="GitHub Repository Link"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={proj.liveUrl || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        projects: projects.map((p) => (p.id === proj.id ? { ...p, liveUrl: e.target.value } : p))
                      })
                    }
                    placeholder="Live Project Link"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                </div>

                <textarea
                  rows={3}
                  value={proj.description || ""}
                  onChange={(e) =>
                    setPortfolioData({
                      ...portfolioData,
                      projects: projects.map((p) => (p.id === proj.id ? { ...p, description: e.target.value } : p))
                    })
                  }
                  placeholder="Project description, problem solved, and your role..."
                  className="app-input w-full p-2.5 text-base sm:text-sm rounded-lg"
                />

                {/* Optional Project Cover Image */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <input
                    id={`proj-img-${proj.id}`}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (url) =>
                        setPortfolioData({
                          ...portfolioData,
                          projects: projects.map((p) => (p.id === proj.id ? { ...p, imageUrl: url } : p))
                        })
                      )
                    }
                  />
                  <label
                    htmlFor={`proj-img-${proj.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                    {proj.imageUrl ? "Change Project Image" : "Upload Project Image (Optional)"}
                  </label>
                  {proj.imageUrl && (
                    <div className="flex items-center gap-2">
                      <img src={proj.imageUrl} alt="Project preview" className="w-12 h-8 rounded object-cover border" />
                      <button
                        type="button"
                        onClick={() =>
                          setPortfolioData({
                            ...portfolioData,
                            projects: projects.map((p) => (p.id === proj.id ? { ...p, imageUrl: "" } : p))
                          })
                        }
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "experience" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Add internships, full-time roles, or freelance work.
              </p>
              <button
                type="button"
                onClick={() =>
                  setPortfolioData({
                    ...portfolioData,
                    experience: [
                      ...experience,
                      { id: "pexp-" + Date.now(), companyName: "", role: "", duration: "", description: "" }
                    ]
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
              >
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>

            {experience.map((exp, idx) => (
              <div key={exp.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Experience #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPortfolioData({
                        ...portfolioData,
                        experience: experience.filter((e) => e.id !== exp.id)
                      })
                    }
                    className="text-slate-400 hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={exp.companyName || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        experience: experience.map((item) =>
                          item.id === exp.id ? { ...item, companyName: e.target.value } : item
                        )
                      })
                    }
                    placeholder="Company Name"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={exp.role || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        experience: experience.map((item) =>
                          item.id === exp.id ? { ...item, role: e.target.value } : item
                        )
                      })
                    }
                    placeholder="Role / Title"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                </div>
                <input
                  type="text"
                  value={exp.duration || ""}
                  onChange={(e) =>
                    setPortfolioData({
                      ...portfolioData,
                      experience: experience.map((item) =>
                        item.id === exp.id ? { ...item, duration: e.target.value } : item
                      )
                    })
                  }
                  placeholder="Duration (e.g. Jan 2024 – Present)"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />
                <textarea
                  rows={3}
                  value={exp.description || ""}
                  onChange={(e) =>
                    setPortfolioData({
                      ...portfolioData,
                      experience: experience.map((item) =>
                        item.id === exp.id ? { ...item, description: e.target.value } : item
                      )
                    })
                  }
                  placeholder="Key responsibilities & outcomes..."
                  className="app-input w-full p-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === "education" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Add colleges, degrees, departments, and academic honors.
              </p>
              <button
                type="button"
                onClick={() =>
                  setPortfolioData({
                    ...portfolioData,
                    education: [
                      ...education,
                      {
                        id: "pedu-" + Date.now(),
                        collegeName: "",
                        degree: "",
                        department: "",
                        academicYear: "",
                        achievements: ""
                      }
                    ]
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
              >
                <Plus className="w-4 h-4" /> Add Education
              </button>
            </div>

            {education.map((edu, idx) => (
              <div key={edu.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Education #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPortfolioData({
                        ...portfolioData,
                        education: education.filter((e) => e.id !== edu.id)
                      })
                    }
                    className="text-slate-400 hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={edu.collegeName || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        education: education.map((item) =>
                          item.id === edu.id ? { ...item, collegeName: e.target.value } : item
                        )
                      })
                    }
                    placeholder="College / University Name"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={edu.degree || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        education: education.map((item) =>
                          item.id === edu.id ? { ...item, degree: e.target.value } : item
                        )
                      })
                    }
                    placeholder="Degree (e.g. B.Tech, B.Sc)"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={edu.department || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        education: education.map((item) =>
                          item.id === edu.id ? { ...item, department: e.target.value } : item
                        )
                      })
                    }
                    placeholder="Department / Major"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={edu.academicYear || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        education: education.map((item) =>
                          item.id === edu.id ? { ...item, academicYear: e.target.value } : item
                        )
                      })
                    }
                    placeholder="Academic Year (e.g. 2021 – 2025)"
                    className="app-input px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                </div>
                <input
                  type="text"
                  value={edu.achievements || ""}
                  onChange={(e) =>
                    setPortfolioData({
                      ...portfolioData,
                      education: education.map((item) =>
                        item.id === edu.id ? { ...item, achievements: e.target.value } : item
                      )
                    })
                  }
                  placeholder="CGPA, Honors, or Academic Achievements (optional)"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === "additional" && (
          <div className="space-y-6">
            {/* Services */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Services Offered
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolioData({
                      ...portfolioData,
                      services: [...services, { id: "psrv-" + Date.now(), title: "", description: "" }]
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Service
                </button>
              </div>
              {services.map((srv) => (
                <div key={srv.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={srv.title || ""}
                      onChange={(e) =>
                        setPortfolioData({
                          ...portfolioData,
                          services: services.map((s) => (s.id === srv.id ? { ...s, title: e.target.value } : s))
                        })
                      }
                      placeholder="Service title (e.g. Web Application Development)"
                      className="app-input flex-1 px-3 py-1.5 text-xs rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolioData({
                          ...portfolioData,
                          services: services.filter((s) => s.id !== srv.id)
                        })
                      }
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={srv.description || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        services: services.map((s) => (s.id === srv.id ? { ...s, description: e.target.value } : s))
                      })
                    }
                    placeholder="What you deliver in this service..."
                    className="app-input w-full p-2 text-xs rounded-lg"
                  />
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Certifications
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolioData({
                      ...portfolioData,
                      certifications: [
                        ...certifications,
                        { id: "pcert-" + Date.now(), name: "", issuer: "", year: "", url: "" }
                      ]
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Certification
                </button>
              </div>
              {certifications.map((cert) => (
                <div key={cert.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={cert.name || ""}
                      onChange={(e) =>
                        setPortfolioData({
                          ...portfolioData,
                          certifications: certifications.map((c) =>
                            c.id === cert.id ? { ...c, name: e.target.value } : c
                          )
                        })
                      }
                      placeholder="Certification Name"
                      className="app-input px-2.5 py-1.5 text-xs rounded-lg"
                    />
                    <input
                      type="text"
                      value={cert.issuer || ""}
                      onChange={(e) =>
                        setPortfolioData({
                          ...portfolioData,
                          certifications: certifications.map((c) =>
                            c.id === cert.id ? { ...c, issuer: e.target.value } : c
                          )
                        })
                      }
                      placeholder="Issuer"
                      className="app-input px-2.5 py-1.5 text-xs rounded-lg"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={cert.year || ""}
                        onChange={(e) =>
                          setPortfolioData({
                            ...portfolioData,
                            certifications: certifications.map((c) =>
                              c.id === cert.id ? { ...c, year: e.target.value } : c
                            )
                          })
                        }
                        placeholder="Year"
                        className="app-input flex-1 px-2.5 py-1.5 text-xs rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPortfolioData({
                            ...portfolioData,
                            certifications: certifications.filter((c) => c.id !== cert.id)
                          })
                        }
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Achievements
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolioData({
                      ...portfolioData,
                      achievements: [...achievements, { id: "pach-" + Date.now(), title: "", description: "" }]
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Achievement
                </button>
              </div>
              {achievements.map((ach) => (
                <div key={ach.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ach.title || ""}
                      onChange={(e) =>
                        setPortfolioData({
                          ...portfolioData,
                          achievements: achievements.map((a) =>
                            a.id === ach.id ? { ...a, title: e.target.value } : a
                          )
                        })
                      }
                      placeholder="Achievement Title"
                      className="app-input flex-1 px-2.5 py-1.5 text-xs rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolioData({
                          ...portfolioData,
                          achievements: achievements.filter((a) => a.id !== ach.id)
                        })
                      }
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={ach.description || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        achievements: achievements.map((a) =>
                          a.id === ach.id ? { ...a, description: e.target.value } : a
                        )
                      })
                    }
                    placeholder="Details (optional)"
                    className="app-input w-full px-2.5 py-1.5 text-xs rounded-lg"
                  />
                </div>
              ))}
            </div>

            {/* Contact Section Configuration */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-indigo-600" />
                Contact Section Settings
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={contactInfo.heading || ""}
                  onChange={(e) =>
                    setPortfolioData({
                      ...portfolioData,
                      contactInfo: { ...contactInfo, heading: e.target.value }
                    })
                  }
                  placeholder="Section Heading (e.g. Get In Touch)"
                  className="app-input px-3 py-2 text-xs rounded-lg"
                />
                <input
                  type="text"
                  value={contactInfo.availability || ""}
                  onChange={(e) =>
                    setPortfolioData({
                      ...portfolioData,
                      contactInfo: { ...contactInfo, availability: e.target.value }
                    })
                  }
                  placeholder="Availability status (e.g. Open to full-time roles)"
                  className="app-input px-3 py-2 text-xs rounded-lg"
                />
              </div>
              <textarea
                rows={2}
                value={contactInfo.note || ""}
                onChange={(e) =>
                  setPortfolioData({
                    ...portfolioData,
                    contactInfo: { ...contactInfo, note: e.target.value }
                  })
                }
                placeholder="Contact invite note..."
                className="app-input w-full p-2.5 text-xs rounded-lg"
              />
            </div>

            {/* Custom Portfolio Sections */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Custom Sections
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolioData({
                      ...portfolioData,
                      customSections: [...customSections, { id: "pcust-" + Date.now(), title: "", content: "" }]
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Custom Section
                </button>
              </div>
              {customSections.map((sec) => (
                <div key={sec.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={sec.title || ""}
                      onChange={(e) =>
                        setPortfolioData({
                          ...portfolioData,
                          customSections: customSections.map((c) =>
                            c.id === sec.id ? { ...c, title: e.target.value } : c
                          )
                        })
                      }
                      placeholder="Section Title"
                      className="app-input flex-1 px-2.5 py-1.5 text-xs rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolioData({
                          ...portfolioData,
                          customSections: customSections.filter((c) => c.id !== sec.id)
                        })
                      }
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={sec.content || ""}
                    onChange={(e) =>
                      setPortfolioData({
                        ...portfolioData,
                        customSections: customSections.map((c) =>
                          c.id === sec.id ? { ...c, content: e.target.value } : c
                        )
                      })
                    }
                    placeholder="Section content..."
                    className="app-input w-full p-2 text-xs rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
