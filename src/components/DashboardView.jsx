import React, { useState } from "react";
import {
  FileText, Plus, Copy, Trash2, Calendar,
  LayoutTemplate, Edit3, FolderOpen, Database, ArrowRight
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
        newTitle.trim() || (useSample ? "Executive Resume" : "Untitled Resume"),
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
      {/* Classic Executive Welcome Banner */}
      <div className="bg-[#132238] rounded-2xl p-6 sm:p-8 text-[#FAF9F6] shadow-md border border-[#264B7F]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-[#B5943C]/40 text-[#F5EEDB] text-xs font-medium">
            <Database className="w-3.5 h-3.5 text-[#B5943C]" />
            <span>Account Portfolio Synchronized</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Welcome back, {currentUser?.name || "Member"}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl font-light">
            Curate, duplicate, and refine your resumes across all target roles. Every revision is preserved in your account.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center min-w-[100px]">
            <div className="font-editorial text-2xl font-bold text-white">{resumesList.length}</div>
            <div className="text-[11px] text-stone-300">Saved Resumes</div>
          </div>

          <button
            type="button"
            onClick={onOpenPdfVault}
            className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-center min-w-[110px] transition group"
          >
            <div className="font-editorial text-2xl font-bold text-[#F5EEDB]">{pdfsCount}</div>
            <div className="text-[11px] text-stone-300 flex items-center justify-center gap-1">
              <span>PDF Vault</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setShowCreateForm(true)}
            className="px-5 py-3.5 rounded-xl bg-[#B5943C] hover:bg-[#9A7B2C] text-[#0D1829] font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>New Resume</span>
          </button>
        </div>
      </div>

      {/* Create Drawer */}
      {showCreateForm && (
        <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-base font-bold text-stone-900">
              Create a New Resume
            </h3>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="text-xs text-stone-400 hover:text-stone-700 font-semibold"
            >
              Cancel
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title (e.g., Senior Engineering Lead, Product Manager...)"
              className="flex-1 px-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#1B365D] outline-hidden bg-[#FAF9F6]"
            />
            <button
              type="button"
              disabled={creating}
              onClick={() => handleCreate(true)}
              className="px-4 py-2.5 bg-[#1B365D] hover:bg-[#132238] text-white font-semibold text-xs rounded-xl transition disabled:opacity-60"
            >
              Start with Executive Sample
            </button>
            <button
              type="button"
              disabled={creating}
              onClick={() => handleCreate(false)}
              className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs rounded-xl border border-stone-300 transition disabled:opacity-60"
            >
              Blank Document
            </button>
          </div>
        </div>
      )}

      {/* Resumes Grid */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-stone-500 mb-3 flex items-center gap-2">
          <FolderOpen className="w-4 h-4 text-[#1B365D]" />
          Saved Resumes ({resumesList.length})
        </h2>

        {resumesList.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-12 text-center">
            <FileText className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="font-editorial font-bold text-stone-800 text-lg">No Resumes Created Yet</h3>
            <p className="text-xs text-stone-500 mt-1">Click "New Resume" above to begin composing.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumesList.map((item) => {
              const isActive = item.id === activeResumeId;
              const tmpl = RESUME_TEMPLATES.find((t) => t.id === item.templateId) || RESUME_TEMPLATES[0];
              const candidateName = item.data?.personalInfo?.fullName || "Unnamed Candidate";
              const candidateRole = item.data?.personalInfo?.jobTitle || "No title set";

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-xl p-5 border transition-all flex flex-col justify-between ${
                    isActive
                      ? "border-[#1B365D] ring-1 ring-[#1B365D]/30 shadow-md"
                      : "border-stone-200 hover:border-stone-300 shadow-2xs hover:shadow-sm"
                  }`}
                >
                  <div>
                    <div
                      className="h-1.5 w-full rounded-full mb-4"
                      style={{ backgroundColor: item.themeColor || "#1B365D" }}
                    />

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial font-bold text-base text-stone-900 line-clamp-1">
                        {item.title}
                      </h3>
                      {isActive && (
                        <span className="shrink-0 px-2 py-0.5 rounded bg-[#F5EEDB] text-[#9A7B2C] border border-[#B5943C]/40 text-[10px] font-bold">
                          Active
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-stone-700 mt-1 truncate">
                      {candidateName}
                    </p>
                    <p className="text-[11px] text-stone-400 truncate">
                      {candidateRole}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-4 pt-3 border-t border-stone-100">
                      <span className="flex items-center gap-1 font-medium text-stone-700">
                        <LayoutTemplate className="w-3.5 h-3.5 text-[#1B365D]" />
                        {tmpl.name}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-stone-400" />
                        {new Date(item.lastModified).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => onOpenResume(item.id)}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#1B365D] hover:bg-[#132238] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Open in Studio</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicateResume(item.id)}
                      className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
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
