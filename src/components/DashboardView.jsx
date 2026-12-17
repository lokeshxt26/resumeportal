import React, { useState } from "react";
import {
  FileText, Plus, Copy, Trash2, Check, Calendar,
  LayoutTemplate, Sparkles, Edit3, FolderOpen, Database, ArrowRight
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

  const handleCreate = async (useSample) => {
    setCreating(true);
    try {
      await onCreateResume(
        newTitle.trim() || (useSample ? "Software Engineer Resume" : "Untitled Resume"),
        useSample
      );
      setNewTitle("");
      setShowCreateForm(false);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-8 space-y-6">
      {/* Top Welcome & Stats Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
            <Database className="w-3.5 h-3.5" />
            <span>Synced to SQLite Account Database</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome back, {currentUser?.name || "Creator"}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Manage all your resumes and jump back into the studio anytime. Every edit is saved automatically to your account.
          </p>
        </div>

        {/* Quick Stats & CTA */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-center min-w-[100px]">
            <div className="text-2xl font-black text-white">{resumesList.length}</div>
            <div className="text-[11px] text-slate-300 font-medium">Saved Resumes</div>
          </div>

          <button
            type="button"
            onClick={onOpenPdfVault}
            className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-center min-w-[110px] transition group"
          >
            <div className="text-2xl font-black text-indigo-300 group-hover:text-white transition">{pdfsCount}</div>
            <div className="text-[11px] text-slate-300 font-medium flex items-center justify-center gap-1">
              <span>Stored PDFs</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setShowCreateForm(true)}
            className="px-5 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-500/30 flex items-center gap-2 transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Resume</span>
          </button>
        </div>
      </div>

      {/* Inline Create New Resume Drawer */}
      {showCreateForm && (
        <div className="bg-white rounded-2xl p-5 border-2 border-indigo-500 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Create a New Resume in Database
            </h3>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="text-xs text-slate-400 hover:text-slate-700 font-semibold"
            >
              Cancel
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Resume Name (e.g., Full Stack Developer - Google, Backend SDE...)"
              className="flex-1 px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
            />
            <button
              type="button"
              disabled={creating}
              onClick={() => handleCreate(true)}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition disabled:opacity-60"
            >
              Start with Company Sample
            </button>
            <button
              type="button"
              disabled={creating}
              onClick={() => handleCreate(false)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 transition disabled:opacity-60"
            >
              Start Blank
            </button>
          </div>
        </div>
      )}

      {/* Resumes Grid */}
      <div>
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
          <FolderOpen className="w-4 h-4 text-indigo-600" />
          Your Saved Resumes ({resumesList.length})
        </h2>

        {resumesList.length === 0 ? (
          <div className="bg-white rounded-3xl border-2 border-dashed border-slate-300 p-12 text-center">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800">No resumes saved yet</h3>
            <p className="text-xs text-slate-500 mt-1">Click "Create New Resume" above to build your first resume.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumesList.map((item) => {
              const isActive = item.id === activeResumeId;
              const tmpl = RESUME_TEMPLATES.find((t) => t.id === item.templateId) || RESUME_TEMPLATES[0];
              const candidateName = item.data?.personalInfo?.fullName || "Unnamed Candidate";
              const candidateRole = item.data?.personalInfo?.jobTitle || "No role set";

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                    isActive
                      ? "border-indigo-500 ring-2 ring-indigo-500/20 shadow-md"
                      : "border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md"
                  }`}
                >
                  <div>
                    {/* Top Accent Strip */}
                    <div
                      className="h-2 w-full rounded-full mb-4"
                      style={{ backgroundColor: item.themeColor || "#4f46e5" }}
                    />

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-base text-slate-900 line-clamp-1">
                        {item.title}
                      </h3>
                      {isActive && (
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">
                          Active
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-slate-600 mt-1 truncate">
                      {candidateName}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {candidateRole}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-4 pt-3 border-t border-slate-100">
                      <span className="flex items-center gap-1 font-semibold text-slate-700">
                        <LayoutTemplate className="w-3.5 h-3.5 text-indigo-500" />
                        {tmpl.name}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {new Date(item.lastModified).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onOpenResume(item.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Open in Studio</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicateResume(item.id)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                      title="Duplicate Resume"
                    >
                      <Copy className="w-4 h-4" />
                    </button>

                    {resumesList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete "${item.title}" permanently from database?`)) {
                            onDeleteResume(item.id);
                          }
                        }}
                        className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition"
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
