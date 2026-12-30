import React, { useRef, useState } from "react";
import {
  X, Save, FolderOpen, Download, Upload, Trash2, AlertTriangle, CheckCircle2
} from "lucide-react";

export default function ProjectsModal({
  isOpen,
  onClose,
  workspace,
  savedProjects,
  onSaveProject,
  onLoadProject,
  onDeleteProject,
  onClearAllData,
  onImportJson
}) {
  const [projectName, setProjectName] = useState(workspace?.projectName || "My Project");
  const fileRef = useRef(null);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProject(projectName.trim() || "Untitled Project");
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(workspace, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const baseName = (workspace?.resumeData?.personalInfo?.fullName || workspace?.projectName || "resumeportal_project")
      .trim()
      .replace(/\s+/g, "_");
    a.download = `${baseName}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        onImportJson(parsed);
        onClose();
      } catch {
        alert("Invalid JSON project file.");
      }
    };
    reader.readAsText(file);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-blue-600" />
              Save, Load & Backup Projects
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage your Resume + Portfolio snapshots locally or export JSON backups.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Browser Storage Notice */}
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>Local Browser Storage Notice:</strong> Your active draft and saved projects are stored locally in this browser without sending personal information to external servers. Clearing browser storage will erase saved projects—use <strong>Export JSON</strong> to keep a permanent file backup.
            </div>
          </div>

          {/* Save Current Project Form */}
          <form onSubmit={handleSave} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Save Current Resume & Portfolio Snapshot
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Project name (e.g. Frontend Role 2026)"
                className="app-input flex-1 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Project</span>
              </button>
            </div>
          </form>

          {/* JSON Export / Import */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Export Project as JSON</span>
            </button>

            <input
              ref={fileRef}
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
              id="modal-import-json"
            />
            <label
              htmlFor="modal-import-json"
              className="py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Upload className="w-4 h-4 text-indigo-600" />
              <span>Import Project from JSON</span>
            </label>
          </div>

          {/* Saved Projects List */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Locally Saved Projects ({savedProjects.length})
              </h3>
              {(savedProjects.length > 0 || true) && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Delete ALL locally saved projects and clear your active draft? This cannot be undone.")) {
                      onClearAllData();
                    }
                  }}
                  className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete All Local Data</span>
                </button>
              )}
            </div>

            {savedProjects.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-500">
                No saved snapshots yet. Save your current work above to load it later.
              </div>
            ) : (
              <div className="space-y-2">
                {savedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {proj.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Saved {new Date(proj.updatedAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onLoadProject(proj);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Load</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(proj.id)}
                        className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-600 hover:bg-red-100"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
