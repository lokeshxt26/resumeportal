import React, { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import EditorTabs from "./components/Editor/EditorTabs";
import ResumePreview from "./components/Preview/ResumePreview";
import AuthGatePage from "./components/AuthGatePage";
import DashboardView from "./components/DashboardView";
import PDFVaultView from "./components/PDFVaultView";
import { api, getToken, setToken } from "./utils/api";
import { downloadDirectPDF } from "./utils/pdfGenerator";
import { createBlankResumeData } from "./data/initialData";
import { Edit3, Eye, Info, CheckCircle2, Loader2, FileText } from "lucide-react";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [dbHealth, setDbHealth] = useState(null);

  // Navigation View: 'studio' | 'dashboard' | 'pdfs'
  const [activeView, setActiveView] = useState("studio");

  // Database-backed Resumes & PDFs
  const [resumesList, setResumesList] = useState([]);
  const [pdfsList, setPdfsList] = useState([]);
  const [activeResumeId, setActiveResumeId] = useState(null);

  // Active Editor State (always starts blank)
  const [resumeData, setResumeData] = useState(() => createBlankResumeData());
  const [activeTitle, setActiveTitle] = useState("Untitled Resume");
  const [selectedTemplateId, setSelectedTemplateId] = useState("corporate");
  const [themeColor, setThemeColor] = useState("#2563eb");
  const [fontFamily, setFontFamily] = useState("'Inter', sans-serif");
  const [fontSize, setFontSize] = useState(13);

  // UI & Sync States
  const [syncStatus, setSyncStatus] = useState("saved");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [mobileView, setMobileView] = useState("editor");
  const [showPrintHint, setShowPrintHint] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const skipNextSyncRef = useRef(true);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 4000);
  };

  const applyResumeToStudio = (resume) => {
    if (!resume) return;
    skipNextSyncRef.current = true;
    setActiveResumeId(resume.id);
    setActiveTitle(resume.title || "Untitled Resume");
    setResumeData(resume.data || createBlankResumeData());
    setSelectedTemplateId(resume.templateId || "corporate");
    setThemeColor(resume.themeColor || "#2563eb");
    setFontFamily(resume.fontFamily || "'Inter', sans-serif");
    setFontSize(resume.fontSize || 13);
  };

  const loadAccountData = async () => {
    const [resumesRes, pdfsRes, healthRes] = await Promise.all([
      api.listResumes(),
      api.listPdfs(),
      api.checkHealth()
    ]);

    setDbHealth(healthRes);
    const loadedResumes = resumesRes.resumes || [];
    const loadedPdfs = pdfsRes.pdfs || [];
    setResumesList(loadedResumes);
    setPdfsList(loadedPdfs);

    if (loadedResumes.length > 0) {
      applyResumeToStudio(loadedResumes[0]);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken();
      if (!token) {
        setAuthChecking(false);
        return;
      }

      try {
        const meRes = await api.getMe();
        setCurrentUser(meRes.user);
        await loadAccountData();
      } catch (err) {
        console.warn("Session invalid or expired:", err.message);
        setToken("");
        setCurrentUser(null);
      } finally {
        setAuthChecking(false);
      }
    };
    initAuth();
  }, []);

  const handleAuthenticated = async (user) => {
    setCurrentUser(user);
    setAuthChecking(true);
    try {
      await loadAccountData();
      setActiveView("studio");
    } finally {
      setAuthChecking(false);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    setCurrentUser(null);
    setResumesList([]);
    setPdfsList([]);
    setActiveResumeId(null);
    setResumeData(createBlankResumeData());
  };

  const persistActiveResume = async () => {
    if (!currentUser || !activeResumeId) return;
    setSyncStatus("saving");
    try {
      const res = await api.updateResume(activeResumeId, {
        title: activeTitle,
        templateId: selectedTemplateId,
        themeColor,
        fontFamily,
        fontSize,
        data: resumeData
      });
      setResumesList((prev) =>
        prev.map((item) => (item.id === activeResumeId ? res.resume : item))
      );
      setSyncStatus("saved");
    } catch (err) {
      console.error("Failed to sync resume:", err);
      setSyncStatus("error");
    }
  };

  // Auto-save active resume changes to backend DB (debounced 500ms)
  useEffect(() => {
    if (!currentUser || !activeResumeId) return;

    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }

    setSyncStatus("saving");
    const timer = setTimeout(() => {
      persistActiveResume();
    }, 500);

    return () => clearTimeout(timer);
  }, [resumeData, activeTitle, selectedTemplateId, themeColor, fontFamily, fontSize, activeResumeId, currentUser]);

  const handleManualSave = async () => {
    await persistActiveResume();
    showToast("Resume saved to your account.");
  };

  const handleOpenResume = (id) => {
    const target = resumesList.find((r) => r.id === id);
    if (target) {
      applyResumeToStudio(target);
      setActiveView("studio");
    }
  };

  const handleCreateResume = async (title) => {
    const res = await api.createResume({ title });
    const created = res.resume;
    setResumesList((prev) => [created, ...prev]);
    applyResumeToStudio(created);
    setActiveView("studio");
  };

  const handleDuplicateResume = async (id) => {
    const res = await api.duplicateResume(id);
    const duplicated = res.resume;
    setResumesList((prev) => [duplicated, ...prev]);
  };

  const handleDeleteResume = async (id) => {
    await api.deleteResume(id);
    const remaining = resumesList.filter((r) => r.id !== id);
    setResumesList(remaining);
    if (activeResumeId === id && remaining.length > 0) {
      applyResumeToStudio(remaining[0]);
    }
  };

  const handleDeletePdf = async (id) => {
    await api.deletePdf(id);
    setPdfsList((prev) => prev.filter((p) => p.id !== id));
  };

  const handleDirectDownload = async () => {
    setIsGeneratingPDF(true);
    const candidateName = resumeData?.personalInfo?.fullName || activeTitle || "Resume";
    const fileName = `${candidateName.trim().replace(/\s+/g, "_")}_Resume.pdf`;

    try {
      await persistActiveResume();
      const { pdfBase64 } = await downloadDirectPDF("resume-printable-area", fileName);

      const savedRes = await api.savePdf({
        resumeId: activeResumeId,
        title: activeTitle,
        fileName,
        templateId: selectedTemplateId,
        pdfBase64
      });

      if (savedRes?.pdf) {
        setPdfsList((prev) => [savedRes.pdf, ...prev]);
        showToast(`"${fileName}" downloaded and saved to your account.`);
      }
    } catch (err) {
      console.error("Direct PDF generation/storage failed:", err);
      window.print();
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handlePrint = () => {
    setShowPrintHint(true);
    setTimeout(() => {
      window.print();
      setShowPrintHint(false);
    }, 300);
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
          <FileText className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          <span>Loading your account...</span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <AuthGatePage onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-hidden">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        selectedTemplateId={selectedTemplateId}
        setSelectedTemplateId={setSelectedTemplateId}
        themeColor={themeColor}
        setThemeColor={setThemeColor}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        setResumeData={setResumeData}
        activeResumeTitle={activeTitle}
        setActiveResumeTitle={setActiveTitle}
        resumesCount={resumesList.length}
        pdfsCount={pdfsList.length}
        currentUser={currentUser}
        onLogout={handleLogout}
        onManualSave={handleManualSave}
        onDirectDownload={handleDirectDownload}
        isGeneratingPDF={isGeneratingPDF}
        syncStatus={syncStatus}
        dbHealth={dbHealth}
      />

      {activeView === "studio" && (
        <>
          {/* Mobile Edit / Preview Switcher */}
          <div className="no-print lg:hidden flex border-b border-slate-200 bg-white px-3 py-2 justify-center gap-2">
            <button
              type="button"
              onClick={() => setMobileView("editor")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition ${
                mobileView === "editor"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Details</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileView("preview")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition ${
                mobileView === "preview"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>

          <main className="flex-1 max-w-[1680px] w-full mx-auto p-3 sm:p-5 flex flex-col lg:flex-row gap-4 lg:gap-5">
            <section
              className={`no-print flex-1 lg:w-[48%] xl:w-[46%] ${
                mobileView === "preview" ? "hidden lg:block" : "block"
              }`}
            >
              <EditorTabs
                resumeData={resumeData}
                setResumeData={setResumeData}
              />
            </section>

            <section
              className={`flex-1 lg:w-[52%] xl:w-[54%] ${
                mobileView === "editor" ? "hidden lg:block" : "block"
              }`}
            >
              <ResumePreview
                resumeData={resumeData}
                selectedTemplateId={selectedTemplateId}
                themeColor={themeColor}
                fontFamily={fontFamily}
                fontSize={fontSize}
                onPrint={handlePrint}
                onDirectDownload={handleDirectDownload}
                isGeneratingPDF={isGeneratingPDF}
              />
            </section>
          </main>
        </>
      )}

      {activeView === "dashboard" && (
        <main className="flex-1 overflow-y-auto">
          <DashboardView
            currentUser={currentUser}
            resumesList={resumesList}
            activeResumeId={activeResumeId}
            pdfsCount={pdfsList.length}
            onOpenResume={handleOpenResume}
            onCreateResume={handleCreateResume}
            onDuplicateResume={handleDuplicateResume}
            onDeleteResume={handleDeleteResume}
            onOpenPdfVault={() => setActiveView("pdfs")}
          />
        </main>
      )}

      {activeView === "pdfs" && (
        <main className="flex-1 overflow-y-auto">
          <PDFVaultView
            pdfsList={pdfsList}
            onDeletePdf={handleDeletePdf}
            onBackToStudio={() => setActiveView("studio")}
          />
        </main>
      )}

      {toastMsg && (
        <div className="no-print fixed bottom-4 right-4 max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2.5 z-50">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <p className="text-xs font-medium">{toastMsg}</p>
        </div>
      )}

      {showPrintHint && (
        <div className="no-print fixed bottom-4 left-4 max-w-sm bg-slate-900 text-white p-3.5 rounded-xl shadow-lg border border-slate-700 flex items-start gap-2.5 z-50">
          <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-200">
            Enable <b>Background graphics</b> in print settings to preserve template colors.
          </p>
        </div>
      )}
    </div>
  );
}
