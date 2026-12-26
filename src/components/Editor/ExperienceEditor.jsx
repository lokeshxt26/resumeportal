import React, { useState } from "react";
import { Plus, Trash2, ChevronDown, ChevronUp, Briefcase } from "lucide-react";

export default function ExperienceEditor({ experiences = [], onChange }) {
  const [expandedId, setExpandedId] = useState(experiences[0]?.id || null);

  const addExperience = () => {
    const newExp = {
      id: "exp-" + Date.now(),
      role: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    };
    onChange([newExp, ...experiences]);
    setExpandedId(newExp.id);
  };

  const removeExperience = (id) => {
    if (window.confirm("Remove this work experience entry?")) {
      onChange(experiences.filter((e) => e.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    onChange(
      experiences.map((exp) => {
        if (exp.id === id) {
          const updated = { ...exp, [field]: value };
          if (field === "current" && value === true) {
            updated.endDate = "";
          }
          return updated;
        }
        return exp;
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Add your work experience starting with your most recent role.
        </p>
        <button
          type="button"
          onClick={addExperience}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      {experiences.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-slate-300 rounded-xl bg-slate-50">
          <Briefcase className="w-9 h-9 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No work experience added</p>
          <p className="text-xs text-slate-500 mt-1">Click "Add Experience" to enter your roles.</p>
          <button
            type="button"
            onClick={addExperience}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Work Experience
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div
                key={exp.id}
                className="border border-slate-200 rounded-xl bg-white overflow-hidden"
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 cursor-pointer select-none border-b border-slate-200/70"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {exp.role || "Job Title"}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {exp.company || "Company Name"} {exp.startDate ? `• ${exp.startDate}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeExperience(exp.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                      title="Delete entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Job Title / Role *
                        </label>
                        <input
                          type="text"
                          value={exp.role || ""}
                          onChange={(e) => updateItem(exp.id, "role", e.target.value)}
                          placeholder="Enter your job title"
                          className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          value={exp.company || ""}
                          onChange={(e) => updateItem(exp.id, "company", e.target.value)}
                          placeholder="Enter company name"
                          className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Location
                        </label>
                        <input
                          type="text"
                          value={exp.location || ""}
                          onChange={(e) => updateItem(exp.id, "location", e.target.value)}
                          placeholder="City, Country or Remote"
                          className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Start Date
                        </label>
                        <input
                          type="text"
                          value={exp.startDate || ""}
                          onChange={(e) => updateItem(exp.id, "startDate", e.target.value)}
                          placeholder="YYYY-MM"
                          className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          End Date
                        </label>
                        <input
                          type="text"
                          disabled={exp.current}
                          value={exp.current ? "Present" : exp.endDate || ""}
                          onChange={(e) => updateItem(exp.id, "endDate", e.target.value)}
                          placeholder="YYYY-MM"
                          className={`w-full px-3 py-2 text-base sm:text-sm border rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden ${
                            exp.current ? "bg-slate-100 text-slate-400 border-slate-200" : "border-slate-300"
                          }`}
                        />
                      </div>

                      <div className="flex items-center sm:pt-5">
                        <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-slate-700">
                          <input
                            type="checkbox"
                            checked={!!exp.current}
                            onChange={(e) => updateItem(exp.id, "current", e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                          />
                          <span>Currently working here</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Responsibilities & Achievements
                      </label>
                      <textarea
                        rows={4}
                        value={exp.description || ""}
                        onChange={(e) => updateItem(exp.id, "description", e.target.value)}
                        placeholder="Describe your key responsibilities and measurable results..."
                        className="w-full p-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden leading-relaxed"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
