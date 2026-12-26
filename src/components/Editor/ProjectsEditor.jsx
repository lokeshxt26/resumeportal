import React from "react";
import { Plus, Trash2, Code, Globe } from "lucide-react";
import { GithubIcon } from "../icons/SocialIcons";

export default function ProjectsEditor({ projects = [], onChange }) {
  const addProject = () => {
    const newProj = {
      id: "proj-" + Date.now(),
      name: "",
      techStack: "",
      liveUrl: "",
      githubUrl: "",
      description: ""
    };
    onChange([...projects, newProj]);
  };

  const removeProject = (id) => {
    onChange(projects.filter((p) => p.id !== id));
  };

  const updateProj = (id, field, value) => {
    onChange(
      projects.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Add projects with technologies used and clickable repository or live links.
        </p>
        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-slate-300 rounded-xl bg-slate-50">
          <Code className="w-9 h-9 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No projects added</p>
          <button
            type="button"
            onClick={addProject}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((proj, idx) => (
            <div key={proj.id} className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <Code className="w-4 h-4 text-blue-600" />
                  Project #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeProject(proj.id)}
                  className="text-slate-400 hover:text-red-600 p-1 rounded transition"
                  title="Remove project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={proj.name || ""}
                    onChange={(e) => updateProj(proj.id, "name", e.target.value)}
                    placeholder="Enter project name"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tech Stack
                  </label>
                  <input
                    type="text"
                    value={proj.techStack || ""}
                    onChange={(e) => updateProj(proj.id, "techStack", e.target.value)}
                    placeholder="Technologies used"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-blue-600" />
                    Live URL
                  </label>
                  <input
                    type="text"
                    value={proj.liveUrl || ""}
                    onChange={(e) => updateProj(proj.id, "liveUrl", e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <GithubIcon className="w-3.5 h-3.5 text-slate-800" />
                    GitHub Repository URL
                  </label>
                  <input
                    type="text"
                    value={proj.githubUrl || ""}
                    onChange={(e) => updateProj(proj.id, "githubUrl", e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Project Description
                </label>
                <textarea
                  rows={3}
                  value={proj.description || ""}
                  onChange={(e) => updateProj(proj.id, "description", e.target.value)}
                  placeholder="Describe what you built and the impact..."
                  className="w-full p-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden leading-relaxed"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
