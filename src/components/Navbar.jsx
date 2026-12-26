import React, { useRef, useState } from "react";
import {
  FileText, Download, Upload, Trash2, Type, ChevronDown, Check,
  LayoutTemplate, FolderOpen, Edit2, Loader2, LogOut, FileCheck2,
  Database, PenTool, CheckCircle2, Smartphone
} from "lucide-react";
import { RESUME_TEMPLATES, COLOR_THEMES, FONT_OPTIONS } from "./templates";
import { initialResumeData, emptyResumeData } from "../data/initialData";

export default function Navbar({
  activeView,
  setActiveView,
  selectedTemplateId,
  setSelectedTemplateId,
  themeColor,
  setThemeColor,
  fontFamily,
  setFontFamily,
  resumeData,
  setResumeData,
  activeResumeTitle,
  setActiveResumeTitle,
  resumesCount = 0,
  pdfsCount = 0,
  currentUser,
  onLogout,
  onDirectDownload,
  isGeneratingPDF,
  syncStatus,
  dbHealth
}) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const fileInputRef = useRef(null);

  const selectedTemplate = RESUME_TEMPLATES.find((t) => t.id === selectedTemplateId) || RESUME_TEMPLATES[0];

  const handleLoadSample = () => {
    if (window.confirm("Load sample executive resume data? This will overwrite your current inputs.")) {
      setResumeData(JSON.parse(JSON.stringify(initialResumeData)));
    }
  };

  const handleClear = () => {
    if (window.confirm("Clear all fields in this resume?")) {
      setResumeData(JSON.parse(JSON.stringify(emptyResumeData)));
    }
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(resumeData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${resumeData?.personalInfo?.fullName || "resume"}_data.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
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
          alert("Invalid resume JSON structure.");
        }
      } catch {
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <header className="no-print bg-[#132238] text-[#FAF9F6] border-b border-[#264B7F]/40 sticky top-0 z-40 shadow-sm">
      <div className="max-w-[1750px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Classic Wordmark & Navigation */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#1B365D] border border-[#B5943C]/60 flex items-center justify-center text-[#F5EEDB] shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-editorial font-bold text-lg tracking-tight text-white">
                  Resumify
                </span>
                <span className="text-[9px] uppercase font-semibold tracking-[0.16em] px-2 py-0.5 rounded bg-[#B5943C]/20 text-[#F5EEDB] border border-[#B5943C]/40">
                  Atelier
                </span>
              </div>

              {activeView === "studio" && (
                <div className="flex items-center gap-1 mt-0.5">
                  {isEditingTitle ? (
                    <input
                      type="text"
                      value={activeResumeTitle}
                      onChange={(e) => setActiveResumeTitle(e.target.value)}
                      onBlur={() => setIsEditingTitle(false)}
                      onKeyDown={(e) => { if (e.key === "Enter") setIsEditingTitle(false); }}
                      autoFocus
                      className="text-xs font-medium text-[#F5EEDB] border-b border-[#B5943C] outline-hidden bg-transparent py-0 px-1"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsEditingTitle(true)}
                      className="text-[11px] font-medium text-stone-300 hover:text-white flex items-center gap-1 truncate max-w-[180px] group"
                      title="Click to rename resume"
                    >
                      <span className="truncate">{activeResumeTitle || "Untitled Resume"}</span>
                      <Edit2 className="w-2.5 h-2.5 text-stone-400 group-hover:text-[#F5EEDB] shrink-0" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Classic Navigation Tabs */}
          <nav className="flex items-center bg-[#0D1829] p-1 rounded-lg border border-white/10 gap-1">
            <button
              type="button"
              onClick={() => setActiveView("studio")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeView === "studio"
                  ? "bg-[#1B365D] text-white border border-[#B5943C]/50 shadow-xs"
                  : "text-stone-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Studio</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView("dashboard")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeView === "dashboard"
                  ? "bg-[#1B365D] text-white border border-[#B5943C]/50 shadow-xs"
                  : "text-stone-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Portfolio</span>
              <span className="px-1.5 py-0.2 rounded bg-white/10 text-[10px]">
                {resumesCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView("pdfs")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeView === "pdfs"
                  ? "bg-[#1B365D] text-white border border-[#B5943C]/50 shadow-xs"
                  : "text-stone-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>PDF Vault</span>
              <span className="px-1.5 py-0.2 rounded bg-[#B5943C]/25 text-[#F5EEDB] text-[10px]">
                {pdfsCount}
              </span>
            </button>
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* DB Sync Badge */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0D1829] border border-white/10 text-[11px]">
            {syncStatus === "saving" ? (
              <>
                <Loader2 className="w-3 h-3 text-[#B5943C] animate-spin" />
                <span className="text-[#F5EEDB]">Saving...</span>
              </>
            ) : syncStatus === "error" ? (
              <>
                <Database className="w-3 h-3 text-red-400" />
                <span className="text-red-300">Sync Error</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span className="text-stone-300">Saved</span>
              </>
            )}
          </div>

          {activeView === "studio" && (
            <>
              {/* Template Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowTemplateMenu(!showTemplateMenu);
                    setShowColorPicker(false);
                    setShowUserMenu(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 hover:border-[#B5943C]/60 bg-[#0D1829] text-xs font-medium text-stone-200 transition"
                >
                  <LayoutTemplate className="w-3.5 h-3.5 text-[#B5943C]" />
                  <span>{selectedTemplate.name}</span>
                  <ChevronDown className="w-3 h-3 text-stone-400" />
                </button>

                {showTemplateMenu && (
                  <div
                    className="absolute left-0 sm:right-0 sm:left-auto mt-1.5 w-72 bg-white text-stone-900 border border-stone-200 rounded-xl shadow-2xl py-1 z-50 max-h-96 overflow-y-auto"
                    onClick={() => setShowTemplateMenu(false)}
                  >
                    <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-100 flex items-center justify-between">
                      <span>Select Design</span>
                      <span className="text-[10px] text-[#1B365D] font-bold">{RESUME_TEMPLATES.length} Formats</span>
                    </div>
                    {RESUME_TEMPLATES.map((tmpl) => (
                      <button
                        key={tmpl.id}
                        type="button"
                        onClick={() => setSelectedTemplateId(tmpl.id)}
                        className={`w-full text-left px-3 py-2.5 flex items-start justify-between text-xs hover:bg-[#FAF9F6] transition ${
                          selectedTemplateId === tmpl.id ? "bg-[#F7F5F0] text-[#1B365D] font-bold" : "text-stone-700"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span>{tmpl.name}</span>
                            {tmpl.badge && (
                              <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                                tmpl.featured
                                  ? "bg-[#F5EEDB] text-[#9A7B2C] border border-[#B5943C]/40"
                                  : "bg-stone-100 text-stone-700"
                              }`}>
                                {tmpl.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-stone-500 font-normal mt-0.5">{tmpl.tagline}</p>
                        </div>
                        {selectedTemplateId === tmpl.id && <Check className="w-4 h-4 text-[#1B365D] shrink-0 mt-0.5" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Accent Color */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowColorPicker(!showColorPicker);
                    setShowTemplateMenu(false);
                    setShowUserMenu(false);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/15 hover:border-[#B5943C]/60 bg-[#0D1829] text-xs font-medium text-stone-200 transition"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0"
                    style={{ backgroundColor: themeColor }}
                  />
                  <span className="hidden sm:inline">Accent</span>
                  <ChevronDown className="w-3 h-3 text-stone-400" />
                </button>

                {showColorPicker && (
                  <div className="absolute right-0 mt-1.5 w-60 bg-white text-stone-900 border border-stone-200 rounded-xl shadow-2xl p-3 z-50 space-y-3">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Accent Palette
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
                          className="group flex flex-col items-center gap-1 p-1 rounded-lg hover:bg-stone-100 transition"
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-black/10 flex items-center justify-center shadow-xs group-hover:scale-110 transition"
                            style={{ backgroundColor: theme.value }}
                          >
                            {themeColor.toLowerCase() === theme.value.toLowerCase() && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </span>
                          <span className="text-[9px] text-stone-600 truncate max-w-full">{theme.name}</span>
                        </button>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                      <span className="text-xs text-stone-600 font-medium">Custom:</span>
                      <input
                        type="color"
                        value={themeColor}
                        onChange={(e) => setThemeColor(e.target.value)}
                        className="w-8 h-8 rounded border border-stone-300 cursor-pointer p-0.5"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Font Selector */}
              <div className="hidden md:flex items-center gap-1 border border-white/15 rounded-lg px-2 py-1 bg-[#0D1829] text-xs">
                <Type className="w-3.5 h-3.5 text-stone-400" />
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="text-xs bg-[#0D1829] text-stone-200 outline-hidden font-medium cursor-pointer"
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f.value} value={f.value}>{f.name}</option>
                  ))}
                </select>
              </div>

              {/* Utilities */}
              <div className="hidden lg:flex items-center gap-1 border-l border-white/10 pl-2">
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="px-2 py-1 text-xs font-medium text-stone-300 hover:text-white hover:bg-white/5 rounded-md transition"
                  title="Load executive sample data"
                >
                  Sample
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 text-stone-400 hover:text-red-400 hover:bg-white/5 rounded-md transition"
                  title="Clear all fields"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleExportJSON}
                  className="p-1.5 text-stone-400 hover:text-white hover:bg-white/5 rounded-md transition"
                  title="Export JSON"
                >
                  <Upload className="w-3.5 h-3.5 rotate-180" />
                </button>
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
                  className="p-1.5 text-stone-400 hover:text-white hover:bg-white/5 rounded-md transition cursor-pointer"
                  title="Import JSON"
                >
                  <Upload className="w-3.5 h-3.5" />
                </label>
              </div>

              {/* Primary Export & Archive PDF */}
              <button
                type="button"
                disabled={isGeneratingPDF}
                onClick={onDirectDownload}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#B5943C] hover:bg-[#9A7B2C] text-[#0D1829] rounded-lg text-xs font-bold shadow-xs transition active:scale-95 disabled:opacity-60"
              >
                {isGeneratingPDF ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </>
                )}
              </button>
            </>
          )}

          {/* Account Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowColorPicker(false);
                setShowTemplateMenu(false);
              }}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-white/15 hover:border-[#B5943C]/60 bg-[#0D1829] text-xs font-medium text-white transition"
            >
              <img
                src={currentUser?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser?.name || "U")}&background=1b365d&color=fff`}
                alt={currentUser?.name}
                className="w-5 h-5 rounded-full object-cover border border-[#B5943C]/50"
              />
              <span className="hidden sm:inline max-w-[110px] truncate">{currentUser?.name}</span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-1.5 w-72 bg-white text-stone-900 border border-stone-200 rounded-xl shadow-2xl p-3.5 z-50 space-y-3">
                <div className="flex items-center gap-3 pb-2.5 border-b border-stone-100">
                  <img
                    src={currentUser?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser?.name || "U")}&background=1b365d&color=fff`}
                    alt={currentUser?.name}
                    className="w-10 h-10 rounded-full object-cover border border-stone-300"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-xs text-stone-900 truncate">{currentUser?.name}</div>
                    <div className="text-[11px] text-stone-500 truncate">{currentUser?.email}</div>
                  </div>
                </div>

                {/* DB Mode & Mobile LAN URL */}
                <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-stone-200 text-[11px] space-y-1">
                  <div className="font-semibold text-[#1B365D] flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-[#9A7B2C]" />
                    <span>{dbHealth?.label || "Database Connected"}</span>
                  </div>
                  {dbHealth?.lanUrls && dbHealth.lanUrls.length > 0 && (
                    <div className="text-stone-600 flex items-start gap-1 pt-0.5">
                      <Smartphone className="w-3.5 h-3.5 shrink-0 mt-0.5 text-stone-400" />
                      <span>
                        Open on Mobile (Wi-Fi): <b className="font-mono text-stone-800">{dbHealth.lanUrls[0]}</b>
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-center">
                  <button
                    type="button"
                    onClick={() => { setActiveView("dashboard"); setShowUserMenu(false); }}
                    className="p-2 rounded-lg bg-[#FAF9F6] hover:bg-stone-100 border border-stone-200 text-xs"
                  >
                    <div className="font-bold text-[#1B365D]">{resumesCount}</div>
                    <div className="text-[10px] text-stone-500">Resumes</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setActiveView("pdfs"); setShowUserMenu(false); }}
                    className="p-2 rounded-lg bg-[#FAF9F6] hover:bg-stone-100 border border-stone-200 text-xs"
                  >
                    <div className="font-bold text-[#9A7B2C]">{pdfsCount}</div>
                    <div className="text-[10px] text-stone-500">Stored PDFs</div>
                  </button>
                </div>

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
        </div>
      </div>
    </header>
  );
}
