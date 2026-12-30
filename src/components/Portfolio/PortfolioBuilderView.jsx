import React, { useState } from "react";
import {
  Edit3, Eye, Sparkles, Download, FolderOpen, RotateCcw,
  Palette, Rocket, X, CheckCircle2, FileArchive, ExternalLink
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
  onResetPortfolio,
  onOpenProjects,
  onGoToResume,
  showToast
}) {
  const [mobileTab, setMobileTab] = useState("editor");
  const [isExporting, setIsExporting] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  const {
    templateId = "modern-dev",
    accentColor = "#2563eb"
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
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 py-4 space-y-4">
      {/* Header Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Portfolio Builder
              </h1>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                No-Code Website Generator
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Build a responsive personal portfolio and export a complete static HTML/CSS/JS ZIP ready for deployment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onUseResumeDetails}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition"
              title="Copy entered personal info, summary, skills, projects, and education from your Resume"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Use My Resume Details</span>
            </button>

            <button
              type="button"
              onClick={onOpenProjects}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Save / Load
            </button>

            <button
              type="button"
              onClick={() => setShowPublishModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Export / Publish ZIP</span>
            </button>

            <button
              type="button"
              onClick={onResetPortfolio}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
              title="Clear all portfolio fields"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Template & Accent Selection */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Portfolio Design Template (5)
            </label>
            <select
              value={templateId}
              onChange={(e) => {
                const chosen = PORTFOLIO_TEMPLATES.find((t) => t.id === e.target.value);
                setPortfolioSettings({
                  ...portfolioSettings,
                  templateId: e.target.value,
                  accentColor: chosen?.defaultAccent || accentColor
                });
              }}
              className="app-input w-full px-2.5 py-1.5 text-xs font-medium rounded-lg"
            >
              {PORTFOLIO_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
              <Palette className="w-3 h-3" />
              Accent Color
            </label>
            <div className="flex flex-wrap items-center gap-2 py-1">
              {PORTFOLIO_ACCENTS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setPortfolioSettings({ ...portfolioSettings, accentColor: c.hex })}
                  title={c.name}
                  className={`w-6 h-6 rounded-full border-2 transition ${
                    accentColor === c.hex
                      ? "border-slate-900 dark:border-white scale-110"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View Switcher */}
      <div className="lg:hidden grid grid-cols-2 gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 sticky top-[68px] z-20 shadow-xs">
        <button
          type="button"
          onClick={() => setMobileTab("editor")}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition ${
            mobileTab === "editor"
              ? "bg-indigo-600 text-white shadow-xs"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Portfolio</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition ${
            mobileTab === "preview"
              ? "bg-indigo-600 text-white shadow-xs"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Eye className="w-4 h-4" />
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
              showToast("Opening Resume Builder so you can review or download your A4 PDF.");
              onGoToResume();
            }}
          />
        </div>
      </div>

      {/* Honest Export / Publish Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <FileArchive className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Export Portfolio Website (ZIP)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Static source bundle ready for free hosting
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <p>
                Direct one-click cloud publishing is not connected to an external hosting account here. Instead, you can download the complete standalone website bundle and host it free in under 60 seconds.
              </p>
              <ul className="space-y-1 text-slate-600 dark:text-slate-400 pt-1">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">index.html</code>, <code className="font-mono">styles.css</code>, <code className="font-mono">script.js</code></span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">assets/</code> folder with your uploaded profile & project images</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">resume.html</code> linked to your portfolio Resume Download button</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><code className="font-mono">README.md</code> with GitHub Pages, Netlify & Vercel setup steps</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <a
                href="https://app.netlify.com/drop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <span>Open Netlify Drop</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPublishModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={handleExportZip}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>{isExporting ? "Generating ZIP..." : "Download Website ZIP"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
