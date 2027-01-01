import React, { useState } from "react";
import {
  Edit3, Eye, Download, FolderOpen, RotateCcw,
  Link2, FileArchive, X, CheckCircle2, ExternalLink
} from "lucide-react";
import PortfolioEditorTabs from "./PortfolioEditorTabs";
import PortfolioPreview from "./PortfolioPreview";
import { PORTFOLIO_TEMPLATES, PORTFOLIO_ACCENTS } from "./templates";
import { exportPortfolioZip } from "../../utils/portfolioZipExporter";

export default function PortfolioBuilderView({
  portfolioData,
  setPortfolioData,
  portfolioSettings,
  setPortfolioSettings,
  resumeData,
  onUseResumeDetails,
  onSyncPortfolioUrlToResume,
  onResetPortfolio,
  onOpenProjects,
  onGoToResume,
  showToast
}) {
  const [mobileTab, setMobileTab] = useState("editor");
  const [isExporting, setIsExporting] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [portfolioUrlInput, setPortfolioUrlInput] = useState(
    portfolioData?.personalProfile?.portfolioUrl || resumeData?.personalInfo?.website || ""
  );

  const {
    templateId = "modern-dev",
    accentColor = "#1d4ed8"
  } = portfolioSettings;

  const handleExportZip = async () => {
    setIsExporting(true);
    try {
      const res = await exportPortfolioZip({
        portfolioData,
        resumeData,
        templateId,
        accentColor
      });
      showToast(`Exported ${res.fileName} (${Math.round(res.fileSize / 1024)} KB)`);
    } catch (err) {
      console.error("ZIP export error:", err);
      showToast("Export failed: " + err.message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-[1640px] mx-auto w-full px-3 sm:px-6 py-4 space-y-4">
      {/* Compact Studio Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 sm:p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-white">
              Portfolio Builder
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Preview responsive portfolio layouts and export a standalone static HTML/CSS/JS ZIP bundle.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onUseResumeDetails}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold transition"
              title="Copy personal info, summary, skills, projects, and education from your Resume"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Use Resume Details</span>
            </button>

            <button
              type="button"
              onClick={onOpenProjects}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Save / Load</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPublishModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export ZIP</span>
            </button>

            <button
              type="button"
              onClick={onResetPortfolio}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
              title="Clear all portfolio fields"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Template Selector + Color + Resume URL Sync */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* 5 Portfolio Template Pills */}
          <div className="lg:col-span-6">
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Portfolio Template (5)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PORTFOLIO_TEMPLATES.map((t) => {
                const active = templateId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setPortfolioSettings({
                        ...portfolioSettings,
                        templateId: t.id,
                        accentColor: t.defaultAccent || accentColor
                      })
                    }
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition ${
                      active
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white"
                        : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {t.name.replace(" Portfolio", "")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accent Color */}
          <div className="lg:col-span-3">
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Accent Color
            </label>
            <div className="flex flex-wrap items-center gap-2 py-0.5">
              {PORTFOLIO_ACCENTS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setPortfolioSettings({ ...portfolioSettings, accentColor: c.hex })}
                  title={c.name}
                  className={`w-5 h-5 rounded-full border-2 transition ${
                    accentColor === c.hex
                      ? "border-slate-900 dark:border-white scale-110"
                      : "border-slate-200 dark:border-slate-700 hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setPortfolioSettings({ ...portfolioSettings, accentColor: e.target.value })}
                title="Custom accent color"
                className="w-5 h-5 rounded border border-slate-300 cursor-pointer"
              />
            </div>
          </div>

          {/* Link Portfolio URL Back to Resume */}
          <div className="lg:col-span-3">
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Add Portfolio URL to Resume
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={portfolioUrlInput}
                onChange={(e) => setPortfolioUrlInput(e.target.value)}
                placeholder="https://yoursite.com"
                className="app-input flex-1 min-w-0 px-2.5 py-1 text-xs"
              />
              <button
                type="button"
                onClick={() => onSyncPortfolioUrlToResume && onSyncPortfolioUrlToResume(portfolioUrlInput)}
                className="px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 shrink-0 transition"
              >
                Link
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Switcher */}
      <div className="lg:hidden grid grid-cols-2 gap-1.5 bg-white dark:bg-slate-900 p-1 rounded-md border border-slate-200 dark:border-slate-800 sticky top-[62px] z-20">
        <button
          type="button"
          onClick={() => setMobileTab("editor")}
          className={`flex items-center justify-center gap-2 py-2 rounded text-xs font-semibold transition ${
            mobileTab === "editor"
              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Portfolio</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex items-center justify-center gap-2 py-2 rounded text-xs font-semibold transition ${
            mobileTab === "preview"
              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={`lg:col-span-5 ${mobileTab === "editor" ? "block" : "hidden lg:block"}`}>
          <PortfolioEditorTabs
            portfolioData={portfolioData}
            setPortfolioData={setPortfolioData}
          />
        </div>

        <div className={`lg:col-span-7 ${mobileTab === "preview" ? "block" : "hidden lg:block"}`}>
          <PortfolioPreview
            portfolioData={portfolioData}
            templateId={templateId}
            accentColor={accentColor}
            onDownloadResume={() => {
              showToast("Opening Resume Builder to review or download your A4 PDF.");
              onGoToResume();
            }}
          />
        </div>
      </div>

      {/* Export ZIP Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FileArchive className="w-5 h-5 text-slate-800 dark:text-slate-200" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Export Portfolio Website (ZIP)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Standalone static bundle ready for GitHub Pages, Netlify, or Vercel
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-md bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <ul className="space-y-1.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">index.html</code>, <code className="font-mono">styles.css</code>, <code className="font-mono">script.js</code></span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">assets/</code> folder containing your profile & project images</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">resume.html</code> linked with all clickable URLs preserved</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">README.md</code> deployment checklist</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <a
                href="https://app.netlify.com/drop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
              >
                <span>Open Netlify Drop</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPublishModal(false)}
                  className="px-4 py-2 rounded-md text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleExportZip}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 disabled:opacity-60 text-white dark:text-slate-900 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isExporting ? "Generating ZIP..." : "Download ZIP"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
