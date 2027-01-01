import React, { useState } from "react";
import {
  Edit3, Eye, RotateCcw, ArrowRight, FolderOpen, Info,
  LayoutGrid, SlidersHorizontal, X, ArrowUp, ArrowDown, Image as ImageIcon
} from "lucide-react";
import EditorTabs from "./Editor/EditorTabs";
import ResumePreview from "./Preview/ResumePreview";
import TemplateGalleryPage from "./TemplateGalleryPage";
import { TEMPLATES, COLOR_THEMES, SECONDARY_COLORS, FONT_OPTIONS } from "./templates";
import { DEFAULT_SECTION_ORDER, SECTION_LABELS } from "../data/initialData";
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
  const [showCustomize, setShowCustomize] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  const {
    templateId = "dark-blue-professional",
    themeColor = "#273447",
    secondaryColor = "#4a6fa5",
    fontFamily = "'Inter', sans-serif",
    fontSize = 12.5,
    pageCount = 1,
    showPhoto = true,
    sectionOrder = DEFAULT_SECTION_ORDER
  } = resumeSettings;

  const currentTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  const updateSetting = (key, value) => {
    setResumeSettings({ ...resumeSettings, [key]: value });
  };

  const applyTemplate = (tpl) => {
    setResumeSettings({
      ...resumeSettings,
      templateId: tpl.id,
      themeColor: tpl.defaultPrimary,
      secondaryColor: tpl.defaultSecondary
    });
    setShowGalleryModal(false);
    showToast(`Switched to ${tpl.name}.`);
  };

  const moveSection = (index, direction) => {
    const next = [...sectionOrder];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    updateSetting("sectionOrder", next);
  };

  const handleDirectPDFDownload = async () => {
    setIsGeneratingPDF(true);
    try {
      const cleanName = (resumeData.personalInfo?.fullName || "Resume")
        .trim()
        .replace(/[^a-z0-9-_ ]/gi, "")
        .replace(/\s+/g, "_");
      const res = await downloadDirectPDF("resume-print-sheet", `${cleanName || "Resume"}.pdf`, pageCount);
      showToast(`Downloaded ${res.fileName} (${res.pages} A4 page${res.pages === 1 ? "" : "s"}, ${res.linkCount} clickable link${res.linkCount === 1 ? "" : "s"}).`);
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
    <div className="max-w-[1640px] mx-auto w-full px-3 sm:px-6 py-4 space-y-4">
      {/* Compact Studio Toolbar */}
      <div className="no-print bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 sm:p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-base font-bold text-slate-900 dark:text-white">
              Resume Builder
            </h1>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {currentTemplate.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGalleryModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Templates ({TEMPLATES.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCustomize(!showCustomize)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition ${
                showCustomize
                  ? "bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300"
                  : "border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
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
              onClick={() => {
                onUseResumeInPortfolio();
                onGoToPortfolio();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <span>Use in Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onResetResume}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
              title="Clear all resume fields"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Quick Inline Bar: Template + Page Size + Font + Photo */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
          <div>
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Active Template
            </label>
            <select
              value={templateId}
              onChange={(e) => {
                const chosen = TEMPLATES.find((t) => t.id === e.target.value);
                if (chosen) applyTemplate(chosen);
              }}
              className="app-input w-full px-2.5 py-1.5 text-xs font-medium"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Page Layout
            </label>
            <div className="grid grid-cols-2 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-md border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => updateSetting("pageCount", 1)}
                className={`py-1 px-2 rounded text-xs font-semibold transition ${
                  pageCount === 1
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                1-Page A4
              </button>
              <button
                type="button"
                onClick={() => updateSetting("pageCount", 2)}
                className={`py-1 px-2 rounded text-xs font-semibold transition ${
                  pageCount === 2
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                2-Page A4
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Font & Size
            </label>
            <div className="flex gap-1.5">
              <select
                value={fontFamily}
                onChange={(e) => updateSetting("fontFamily", e.target.value)}
                className="app-input flex-1 px-2 py-1.5 text-xs"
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
                className="app-input w-20 px-2 py-1.5 text-xs"
              >
                <option value={10.5}>10.5px</option>
                <option value={11}>11px</option>
                <option value={11.5}>11.5px</option>
                <option value={12}>12px</option>
                <option value={12.5}>12.5px</option>
                <option value={13}>13px</option>
                <option value={14}>14px</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Profile Photo
            </label>
            <button
              type="button"
              onClick={() => updateSetting("showPhoto", !showPhoto)}
              className={`w-full py-1.5 px-3 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                showPhoto
                  ? "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                  : "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{showPhoto ? "Show Photo (if uploaded)" : "Photo Hidden"}</span>
            </button>
          </div>
        </div>

        {/* Expanded Customization Drawer: Primary Color, Secondary Color & Section Order */}
        {showCustomize && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Primary Color */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Primary Color
                </label>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 cursor-pointer">
                  <span>Custom</span>
                  <input
                    type="color"
                    value={themeColor}
                    onChange={(e) => updateSetting("themeColor", e.target.value)}
                    className="w-5 h-5 rounded border border-slate-300 cursor-pointer"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {COLOR_THEMES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => updateSetting("themeColor", c.hex)}
                    title={c.name}
                    className={`w-6 h-6 rounded-full border-2 transition ${
                      themeColor === c.hex
                        ? "border-slate-900 dark:border-white scale-110"
                        : "border-slate-200 dark:border-slate-700 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Secondary Color */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Secondary Color
                </label>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 cursor-pointer">
                  <span>Custom</span>
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => updateSetting("secondaryColor", e.target.value)}
                    className="w-5 h-5 rounded border border-slate-300 cursor-pointer"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {SECONDARY_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => updateSetting("secondaryColor", c.hex)}
                    title={c.name}
                    className={`w-6 h-6 rounded-full border-2 transition ${
                      secondaryColor === c.hex
                        ? "border-slate-900 dark:border-white scale-110"
                        : "border-slate-200 dark:border-slate-700 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Section Order */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Section Order
                </label>
                <button
                  type="button"
                  onClick={() => updateSetting("sectionOrder", [...DEFAULT_SECTION_ORDER])}
                  className="text-[11px] text-blue-700 dark:text-blue-400 hover:underline font-medium"
                >
                  Reset
                </button>
              </div>
              <div className="max-h-36 overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-md divide-y divide-slate-100 dark:divide-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                {sectionOrder.map((key, idx) => (
                  <div key={key} className="flex items-center justify-between px-2.5 py-1 text-xs">
                    <span className="text-slate-700 dark:text-slate-200 font-medium">
                      {SECTION_LABELS[key] || key}
                    </span>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSection(idx, -1)}
                        className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
                        title="Move up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === sectionOrder.length - 1}
                        onClick={() => moveSection(idx, 1)}
                        className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30"
                        title="Move down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Print Hint */}
      {showPrintHint && (
        <div className="no-print flex items-center justify-between gap-3 px-4 py-2.5 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-md text-xs text-blue-900 dark:text-blue-200">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-700 shrink-0" />
            <span>
              In Print dialog, select <strong>Save as PDF</strong>, Paper Size <strong>A4</strong>, enable <strong>Background graphics</strong>, and uncheck Headers/Footers for crisp vector output.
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

      {/* Mobile View Switcher */}
      <div className="no-print lg:hidden grid grid-cols-2 gap-1.5 bg-white dark:bg-slate-900 p-1 rounded-md border border-slate-200 dark:border-slate-800 sticky top-[62px] z-20">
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
          <span>Edit Info</span>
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
          <span>A4 Preview</span>
        </button>
      </div>

      {/* Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={`no-print lg:col-span-6 xl:col-span-5 ${mobileTab === "editor" ? "block" : "hidden lg:block"}`}>
          <EditorTabs resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className={`lg:col-span-6 xl:col-span-7 ${mobileTab === "preview" ? "block" : "hidden lg:block"} print:block print:w-full`}>
          <ResumePreview
            resumeData={resumeData}
            selectedTemplateId={templateId}
            themeColor={themeColor}
            secondaryColor={secondaryColor}
            fontFamily={fontFamily}
            fontSize={fontSize}
            pageCount={pageCount}
            showPhoto={showPhoto}
            sectionOrder={sectionOrder}
            onSwitchToTwoPage={() => updateSetting("pageCount", 2)}
            onOpenTemplates={() => setShowGalleryModal(true)}
            onPrint={handlePrint}
            onDirectDownload={handleDirectPDFDownload}
            isGeneratingPDF={isGeneratingPDF}
          />
        </div>
      </div>

      {/* Template Gallery Modal */}
      {showGalleryModal && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setShowGalleryModal(false)}
        >
          <div
            className="w-full max-w-6xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Switch Resume Template
              </span>
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <TemplateGalleryPage
                isModal
                selectedTemplateId={templateId}
                onSelectTemplate={applyTemplate}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
