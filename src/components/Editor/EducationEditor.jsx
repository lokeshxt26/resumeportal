import React from "react";
import { Plus, Trash2, GraduationCap } from "lucide-react";

export default function EducationEditor({ education = [], onChange }) {
  const addEducation = () => {
    const newEdu = {
      id: "edu-" + Date.now(),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      location: "",
      startDate: "",
      endDate: "",
      grade: ""
    };
    onChange([...education, newEdu]);
  };

  const removeEducation = (id) => {
    onChange(education.filter((e) => e.id !== id));
  };

  const updateEdu = (id, field, value) => {
    onChange(
      education.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Add your degrees, diplomas, or academic background.
        </p>
        <button
          type="button"
          onClick={addEducation}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      {education.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-slate-300 rounded-xl bg-slate-50">
          <GraduationCap className="w-9 h-9 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No education added</p>
          <button
            type="button"
            onClick={addEducation}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Education
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((edu, idx) => (
            <div key={edu.id} className="border border-slate-200 rounded-xl p-4 bg-white">
              <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  Education #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="text-slate-400 hover:text-red-600 p-1 rounded transition"
                  title="Remove education"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Degree / Program *
                  </label>
                  <input
                    type="text"
                    value={edu.degree || ""}
                    onChange={(e) => updateEdu(edu.id, "degree", e.target.value)}
                    placeholder="Enter degree name"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Field of Study
                  </label>
                  <input
                    type="text"
                    value={edu.fieldOfStudy || ""}
                    onChange={(e) => updateEdu(edu.id, "fieldOfStudy", e.target.value)}
                    placeholder="Enter major or field"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    School / University *
                  </label>
                  <input
                    type="text"
                    value={edu.institution || ""}
                    onChange={(e) => updateEdu(edu.id, "institution", e.target.value)}
                    placeholder="Enter institution name"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={edu.location || ""}
                    onChange={(e) => updateEdu(edu.id, "location", e.target.value)}
                    placeholder="City, Country"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Start & End Year
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={edu.startDate || ""}
                      onChange={(e) => updateEdu(edu.id, "startDate", e.target.value)}
                      placeholder="Start"
                      className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                    />
                    <input
                      type="text"
                      value={edu.endDate || ""}
                      onChange={(e) => updateEdu(edu.id, "endDate", e.target.value)}
                      placeholder="End"
                      className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Grade / GPA
                  </label>
                  <input
                    type="text"
                    value={edu.grade || ""}
                    onChange={(e) => updateEdu(edu.id, "grade", e.target.value)}
                    placeholder="Optional GPA or score"
                    className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
