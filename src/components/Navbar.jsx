import React, { useRef, useState } from "react";
import {
  FileText, Download, Upload, Trash2, Type, ChevronDown, Check,
  LayoutTemplate, FolderOpen, Edit2, Loader2, LogOut, FileCheck2,
  Database, PenTool, CheckCircle2, Save, Menu, X, Smartphone
} from "lucide-react";
import { RESUME_TEMPLATES, COLOR_THEMES, FONT_OPTIONS } from "./templates";
import { createBlankResumeData } from "../data/initialData";

export default function Navbar({
  activeView,
  setActiveView,
  selectedTemplateId,
  setSelectedTemplateId,
  themeColor,
  setThemeColor,
  fontFamily,
  setFontFamily,
  setResumeData,
  activeResumeTitle,
  setActiveResumeTitle,
  resumesCount = 0,
  pdfsCount = 0,
  currentUser,
  onLogout,
  onManualSave,
  onDirectDownload,
  isGeneratingPDF,
  syncStatus,
  dbHealth
}) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const fileInputRef = useRef(null);

  const selectedTemplate = RESUME_TEMPLATES.find((t) => t.id === selectedTemplateId) || RESUME_TEMPLATES[0];

  const handleClear = () => {
    if (window.confirm("Clear all fields in this resume?")) {
      setResumeData(createBlankResumeData());
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.personalInfo) {
          setResumeData(parsed);
        } else {
          alert("Invalid resume JSON file.");
        }
      } catch {
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-40">
      {/* Primary Top Bar */}
      <div className="max-w-[1680px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: Brand & Primary Navigation */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setActiveView("studio")}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <FileText className="w-4 h-4" />
            </div>
            <span className="font-heading font-bold text-base text-slate-900 tracking-tight">
              ResumePortal
            </span>
          </button>

          <nav className="hidden md:flex items-center bg-slate-100 p-1 rounded-lg gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setActiveView("studio")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                activeView === "studio"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Builder</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView("dashboard")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                activeView === "dashboard"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>My Resumes</span>
              <span className="px-1.5 rounded bg-slate-200 text-slate-700 text-[10px]">
                {resumesCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView("pdfs")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                activeView === "pdfs"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Saved PDFs</span>
              <span className="px-1.5 rounded bg-blue-100 text-blue-700 text-[10px]">
                {pdfsCount}
              </span>
            </button>
          </nav>
        </div>

        {/* Right: Sync Status, Primary Actions & Account */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Sync Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs whitespace-nowrap">
            {syncStatus === "saving" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                <span className="text-slate-600">Saving...</span>
              </>
            ) : syncStatus === "error" ? (
              <>
                <Database className="w-3.5 h-3.5 text-red-500" />
                <span className="text-red-600">Sync error</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-slate-600">Saved</span>
              </>
            )}
          </div>

          {activeView === "studio" && (
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={onManualSave}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition whitespace-nowrap"
                title="Save changes to your account"
              >
                <Save className="w-3.5 h-3.5 text-slate-600" />
                <span>Save</span>
              </button>

              <button
                type="button"
                disabled={isGeneratingPDF}
                onClick={onDirectDownload}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition disabled:opacity-60 whitespace-nowrap"
              >
                {isGeneratingPDF ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving PDF...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Account Avatar Dropdown (Desktop) */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowColorPicker(false);
                setShowTemplateMenu(false);
              }}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 transition"
            >
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                {(currentUser?.name || "U").charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[110px] truncate">{currentUser?.name}</span>
              <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-1.5 w-64 bg-white border border-slate-200 rounded-xl shadow-lg p-3.5 z-50 space-y-3">
                <div className="pb-2.5 border-b border-slate-100">
                  <div className="font-semibold text-xs text-slate-900 truncate">{currentUser?.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{currentUser?.email}</div>
                </div>

                {dbHealth?.lanUrls && dbHealth.lanUrls.length > 0 && (
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-600" />
                    <span className="break-all">
                      Mobile Wi-Fi: <strong className="font-mono text-slate-800">{dbHealth.lanUrls[0]}</strong>
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Quick Download + Menu Toggle */}
          <div className="flex md:hidden items-center gap-1.5">
            {activeView === "studio" && (
              <button
                type="button"
                disabled={isGeneratingPDF}
                onClick={onDirectDownload}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold disabled:opacity-60"
              >
                {isGeneratingPDF ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                <span>PDF</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Studio Formatting Sub-Toolbar (Desktop/Tablet) — prevents primary navbar overcrowding */}
      {activeView === "studio" && (
        <div className="hidden md:block bg-slate-50 border-t border-slate-200">
          <div className="max-w-[1680px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
            {/* Resume Title */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Resume:</span>
              {isEditingTitle ? (
                <input
                  type="text"
                  value={activeResumeTitle}
                  onChange={(e) => setActiveResumeTitle(e.target.value)}
                  onBlur={() => setIsEditingTitle(false)}
                  onKeyDown={(e) => { if (e.key === "Enter") setIsEditingTitle(false); }}
                  autoFocus
                  className="text-xs font-semibold text-blue-700 border-b border-blue-600 outline-hidden bg-transparent py-0.5 px-1"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditingTitle(true)}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 truncate max-w-[240px]"
                  title="Click to rename resume"
                >
                  <span className="truncate">{activeResumeTitle || "Untitled Resume"}</span>
                  <Edit2 className="w-3 h-3 text-slate-400 shrink-0" />
                </button>
              )}
            </div>

            {/* Template, Accent, Font, Import, Clear */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Template Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowTemplateMenu(!showTemplateMenu);
                    setShowColorPicker(false);
                    setShowUserMenu(false);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 hover:border-slate-400 bg-white text-xs font-medium text-slate-700 transition"
                >
                  <LayoutTemplate className="w-3.5 h-3.5 text-blue-600" />
                  <span>{selectedTemplate.name}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {showTemplateMenu && (
                  <div
                    className="absolute right-0 mt-1.5 w-72 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50 max-h-96 overflow-y-auto"
                    onClick={() => setShowTemplateMenu(false)}
                  >
                    <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                      Templates ({RESUME_TEMPLATES.length})
                    </div>
                    {RESUME_TEMPLATES.map((tmpl) => (
                      <button
                        key={tmpl.id}
                        type="button"
                        onClick={() => setSelectedTemplateId(tmpl.id)}
                        className={`w-full text-left px-3 py-2 flex items-start justify-between text-xs hover:bg-slate-50 transition ${
                          selectedTemplateId === tmpl.id ? "bg-blue-50 text-blue-700 font-semibold" : "text-slate-700"
                        }`}
                      >
                        <div>
                          <div>{tmpl.name}</div>
                          <p className="text-[11px] text-slate-500 font-normal mt-0.5">{tmpl.tagline}</p>
                        </div>
                        {selectedTemplateId === tmpl.id && <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Color Picker */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowColorPicker(!showColorPicker);
                    setShowTemplateMenu(false);
                    setShowUserMenu(false);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 hover:border-slate-400 bg-white text-xs font-medium text-slate-700 transition"
                  title="Accent Color"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                    style={{ backgroundColor: themeColor }}
                  />
                  <span>Color</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {showColorPicker && (
                  <div className="absolute right-0 mt-1.5 w-56 bg-white border border-slate-200 rounded-xl shadow-lg p-3 z-50 space-y-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Accent Color
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {COLOR_THEMES.map((theme) => (
                        <button
                          key={theme.value}
                          type="button"
                          onClick={() => {
                            setThemeColor(theme.value);
                            setShowColorPicker(false);
                          }}
                          className="flex flex-col items-center gap-1 p-1 rounded-lg hover:bg-slate-100 transition"
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-black/10 flex items-center justify-center"
                            style={{ backgroundColor: theme.value }}
                          >
                            {themeColor.toLowerCase() === theme.value.toLowerCase() && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </span>
                          <span className="text-[10px] text-slate-600 truncate max-w-full">{theme.name}</span>
                        </button>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-600">Custom:</span>
                      <input
                        type="color"
                        value={themeColor}
                        onChange={(e) => setThemeColor(e.target.value)}
                        className="w-8 h-8 rounded border border-slate-300 cursor-pointer p-0.5"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Font Selector */}
              <div className="flex items-center gap-1 border border-slate-300 rounded-lg px-2 py-1 bg-white text-xs">
                <Type className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="text-xs bg-white text-slate-700 outline-hidden font-medium cursor-pointer"
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f.value} value={f.value}>{f.name}</option>
                  ))}
                </select>
              </div>

              {/* Import & Clear */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportJSON}
                className="hidden"
                id="import-json-input"
              />
              <label
                htmlFor="import-json-input"
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition cursor-pointer"
                title="Import Resume JSON"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Import</span>
              </label>

              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 bg-white border border-slate-300 rounded-lg transition"
                title="Clear all fields"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => { setActiveView("studio"); setMobileMenuOpen(false); }}
              className={`py-2 px-2 rounded-lg text-xs font-semibold flex flex-col items-center gap-1 border ${
                activeView === "studio" ? "bg-blue-50 border-blue-200 text-blue-700" : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>Builder</span>
            </button>
            <button
              type="button"
              onClick={() => { setActiveView("dashboard"); setMobileMenuOpen(false); }}
              className={`py-2 px-2 rounded-lg text-xs font-semibold flex flex-col items-center gap-1 border ${
                activeView === "dashboard" ? "bg-blue-50 border-blue-200 text-blue-700" : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <FolderOpen className="w-4 h-4" />
              <span>Resumes ({resumesCount})</span>
            </button>
            <button
              type="button"
              onClick={() => { setActiveView("pdfs"); setMobileMenuOpen(false); }}
              className={`py-2 px-2 rounded-lg text-xs font-semibold flex flex-col items-center gap-1 border ${
                activeView === "pdfs" ? "bg-blue-50 border-blue-200 text-blue-700" : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <FileCheck2 className="w-4 h-4" />
              <span>PDFs ({pdfsCount})</span>
            </button>
          </div>

          {activeView === "studio" && (
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Resume Title</label>
                <input
                  type="text"
                  value={activeResumeTitle}
                  onChange={(e) => setActiveResumeTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Template</label>
                  <select
                    value={selectedTemplateId}
                    onChange={(e) => setSelectedTemplateId(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    {RESUME_TEMPLATES.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Font</label>
                  <select
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f.value} value={f.value}>{f.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {COLOR_THEMES.slice(0, 6).map((theme) => (
                    <button
                      key={theme.value}
                      type="button"
                      onClick={() => setThemeColor(theme.value)}
                      className="w-6 h-6 rounded-full border border-black/10 flex items-center justify-center"
                      style={{ backgroundColor: theme.value }}
                    >
                      {themeColor.toLowerCase() === theme.value.toLowerCase() && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => { onManualSave(); setMobileMenuOpen(false); }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold flex items-center gap-1"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { handleClear(); setMobileMenuOpen(false); }}
                    className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 truncate">{currentUser?.name}</div>
              <div className="text-[11px] text-slate-500 truncate">{currentUser?.email}</div>
            </div>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); onLogout(); }}
              className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
