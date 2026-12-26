import React, { useState } from "react";
import {
  FileText, Plus, Copy, Trash2, Calendar,
  LayoutTemplate, Edit3, FolderOpen, ArrowRight
} from "lucide-react";
import { RESUME_TEMPLATES } from "./templates";

export default function DashboardView({
  currentUser,
  resumesList,
  activeResumeId,
  pdfsCount,
  onOpenResume,
  onCreateResume,
  onDuplicateResume,
  onDeleteResume,
  onOpenPdfVault
}) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await onCreateResume(newTitle.trim() || "Untitled Resume");
      setNewTitle("");
      setShowCreateForm(false);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header Summary */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
            Welcome, {currentUser?.name || "User"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your saved resumes and access them anytime from any device.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
            <div className="text-lg font-bold text-slate-900">{resumesList.length}</div>
            <div className="text-[11px] text-slate-500">Resumes</div>
          </div>

          <button
            type="button"
            onClick={onOpenPdfVault}
            className="px-3.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition"
          >
            <div className="text-lg font-bold text-blue-600">{pdfsCount}</div>
            <div className="text-[11px] text-slate-500 flex items-center gap-1">
              <span>Saved PDFs</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setShowCreateForm(true)}
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition"
          >
            <Plus className="w-4 h-4" />
            <span>New Resume</span>
          </button>
        </div>
      </div>

      {/* Inline Create Form */}
      {showCreateForm && (
        <form onSubmit={handleCreate} className="bg-white rounded-xl p-5 border border-blue-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Create New Blank Resume</h3>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Resume title (e.g. Software Engineer Resume)"
              className="flex-1 px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden"
            />
            <button
              type="submit"
              disabled={creating}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-lg transition disabled:opacity-60"
            >
              {creating ? "Creating..." : "Create Resume"}
            </button>
          </div>
        </form>
      )}

      {/* Resumes Grid */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
          <FolderOpen className="w-4 h-4 text-blue-600" />
          <span>Your Resumes ({resumesList.length})</span>
        </h2>

        {resumesList.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-slate-300 p-10 text-center">
            <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="font-semibold text-slate-800 text-sm">No resumes saved yet</h3>
            <p className="text-xs text-slate-500 mt-1">Click "New Resume" above to start building your resume.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumesList.map((item) => {
              const isActive = item.id === activeResumeId;
              const tmpl = RESUME_TEMPLATES.find((t) => t.id === item.templateId) || RESUME_TEMPLATES[0];
              const candidateName = item.data?.personalInfo?.fullName || "Blank Resume";
              const candidateRole = item.data?.personalInfo?.jobTitle || "Click Open to enter details";

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-xl p-5 border transition flex flex-col justify-between ${
                    isActive
                      ? "border-blue-600 ring-1 ring-blue-600/20"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div>
                    <div
                      className="h-1.5 w-full rounded-full mb-3.5"
                      style={{ backgroundColor: item.themeColor || "#2563eb" }}
                    />

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-sm text-slate-900 truncate">
                        {item.title}
                      </h3>
                      {isActive && (
                        <span className="shrink-0 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold">
                          Active
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-medium text-slate-700 mt-1 truncate">
                      {candidateName}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {candidateRole}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-4 pt-3 border-t border-slate-100">
                      <span className="flex items-center gap-1 font-medium text-slate-600 truncate">
                        <LayoutTemplate className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{tmpl.name}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {new Date(item.lastModified).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onOpenResume(item.id)}
                      className="flex-1 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Open Builder</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicateResume(item.id)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                      title="Duplicate Resume"
                    >
                      <Copy className="w-4 h-4" />
                    </button>

                    {resumesList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete "${item.title}" permanently?`)) {
                            onDeleteResume(item.id);
                          }
                        }}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
                        title="Delete Resume"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
