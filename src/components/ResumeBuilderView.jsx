import React, { useState } from "react";
import {
  Edit3, Eye, Palette, Type, FileText, RotateCcw,
  ArrowRight, FolderOpen, Info, Sparkles
} from "lucide-react";
import EditorTabs from "./Editor/EditorTabs";
import ResumePreview from "./Preview/ResumePreview";
import { TEMPLATES, COLOR_THEMES, FONT_OPTIONS } from "./templates";
import { downloadDirectPDF } from "../utils/pdfGenerator";

export default function ResumeBuilderView({
  resumeData,
  setResumeData,
  resumeSettings,
  setResumeSettings,
  onResetResume,
  onOpenProjects,
  onGoToPortfolio,
  onUseResumeInPortfolio,
  showToast
}) {
  const [mobileTab, setMobileTab] = useState("editor"); // 'editor' | 'preview'
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [showPrintHint, setShowPrintHint] = useState(false);

  const {
    templateId = "modern-professional",
    themeColor = "#2563eb",
    fontFamily = "'Inter', sans-serif",
    fontSize = 13,
    pageCount = 1
  } = resumeSettings;

  const updateSetting = (key, value) => {
    setResumeSettings({ ...resumeSettings, [key]: value });
  };

  const handleDirectPDFDownload = async () => {
    setIsGeneratingPDF(true);
    try {
      const cleanName = (resumeData.personalInfo?.fullName || "Resume")
        .trim()
        .replace(/[^a-z0-9-_ ]/gi, "")
        .replace(/\s+/g, "_");
      await downloadDirectPDF("resume-print-sheet", `${cleanName || "Resume"}.pdf`, pageCount);
      showToast("Resume PDF downloaded to your device.");
    } catch (err) {
      console.error("PDF download failed:", err);
      showToast("PDF export failed: " + err.message);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handlePrint = () => {
    setShowPrintHint(true);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 py-4 space-y-4">
      {/* Top Studio Settings Bar */}
      <div className="no-print bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Resume Builder
              </h1>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                A4 Layout Engine
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All fields start blank. Edit details on the left and watch your A4 resume update live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenProjects}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Save / Load Project
            </button>

            <button
              type="button"
              onClick={() => {
                onUseResumeInPortfolio();
                onGoToPortfolio();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Portfolio from Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onResetResume}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
              title="Clear all resume fields"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Template, Page Settings, Color & Typography Controls */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
          {/* Template Selector */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Resume Template (5)
            </label>
            <select
              value={templateId}
              onChange={(e) => updateSetting("templateId", e.target.value)}
              className="app-input w-full px-2.5 py-1.5 text-xs font-medium rounded-lg"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Page Settings: Single vs Two Page A4 */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
              <FileText className="w-3 h-3" />
              Resume Page Settings
            </label>
            <div className="grid grid-cols-2 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => updateSetting("pageCount", 1)}
                className={`py-1 px-2 rounded-md text-xs font-semibold transition ${
                  pageCount === 1
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                Single Page (A4)
              </button>
              <button
                type="button"
                onClick={() => updateSetting("pageCount", 2)}
                className={`py-1 px-2 rounded-md text-xs font-semibold transition ${
                  pageCount === 2
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                Two Page (A4)
              </button>
            </div>
          </div>

          {/* Font & Size */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
              <Type className="w-3 h-3" />
              Typography & Size
            </label>
            <div className="flex gap-1.5">
              <select
                value={fontFamily}
                onChange={(e) => updateSetting("fontFamily", e.target.value)}
                className="app-input flex-1 px-2 py-1.5 text-xs rounded-lg"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.id} value={f.value}>
                    {f.name}
                  </option>
                ))}
              </select>
              <select
                value={fontSize}
                onChange={(e) => updateSetting("fontSize", Number(e.target.value))}
                className="app-input w-20 px-2 py-1.5 text-xs rounded-lg"
                title="Base font size"
              >
                <option value={11}>11px</option>
                <option value={12}>12px</option>
                <option value={13}>13px</option>
                <option value={14}>14px</option>
              </select>
            </div>
          </div>

          {/* Theme Color Swatches */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
              <Palette className="w-3 h-3" />
              Accent Color
            </label>
            <div className="flex items-center gap-1.5 py-1">
              {COLOR_THEMES.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => updateSetting("themeColor", color.hex)}
                  title={color.name}
                  className={`w-6 h-6 rounded-full border-2 transition ${
                    themeColor === color.hex
                      ? "border-slate-900 dark:border-white scale-110"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Print Hint */}
      {showPrintHint && (
        <div className="no-print flex items-center justify-between gap-3 px-4 py-2.5 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-xl text-xs text-blue-900 dark:text-blue-200">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              In your browser print dialog, choose <strong>Save as PDF</strong>, set Paper Size to <strong>A4</strong>, and uncheck Headers/Footers for selectable vector text.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowPrintHint(false)}
            className="text-blue-700 dark:text-blue-300 font-semibold hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Mobile Toggle Bar */}
      <div className="no-print lg:hidden grid grid-cols-2 gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 sticky top-[68px] z-20 shadow-xs">
        <button
          type="button"
          onClick={() => setMobileTab("editor")}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition ${
            mobileTab === "editor"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Details</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition ${
            mobileTab === "preview"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Resume Preview</span>
        </button>
      </div>

      {/* Split Screen Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={`no-print lg:col-span-6 xl:col-span-5 ${mobileTab === "editor" ? "block" : "hidden lg:block"}`}>
          <EditorTabs resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className={`lg:col-span-6 xl:col-span-7 ${mobileTab === "preview" ? "block" : "hidden lg:block"} print:block print:w-full`}>
          <ResumePreview
            resumeData={resumeData}
            selectedTemplateId={templateId}
            themeColor={themeColor}
            fontFamily={fontFamily}
            fontSize={fontSize}
            pageCount={pageCount}
            onSwitchToTwoPage={() => updateSetting("pageCount", 2)}
            onPrint={handlePrint}
            onDirectDownload={handleDirectPDFDownload}
            isGeneratingPDF={isGeneratingPDF}
          />
        </div>
      </div>
    </div>
  );
}
