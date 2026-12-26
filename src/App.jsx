import React, { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import EditorTabs from "./components/Editor/EditorTabs";
import ResumePreview from "./components/Preview/ResumePreview";
import AuthGatePage from "./components/AuthGatePage";
import DashboardView from "./components/DashboardView";
import PDFVaultView from "./components/PDFVaultView";
import { api, getToken, setToken } from "./utils/api";
import { downloadDirectPDF } from "./utils/pdfGenerator";
import { emptyResumeData } from "./data/initialData";
import confetti from "canvas-confetti";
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

  // Active Editor State
  const [resumeData, setResumeData] = useState(emptyResumeData);
  const [activeTitle, setActiveTitle] = useState("Executive Resume");
  const [selectedTemplateId, setSelectedTemplateId] = useState("corporate");
  const [themeColor, setThemeColor] = useState("#1b365d");
  const [fontFamily, setFontFamily] = useState("'Inter', sans-serif");
  const [fontSize, setFontSize] = useState(13);

  // UI & Sync States
  const [syncStatus, setSyncStatus] = useState("saved");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [mobileView, setMobileView] = useState("editor");
  const [showPrintHint, setShowPrintHint] = useState(false);
  const [vaultToast, setVaultToast] = useState("");

  const skipNextSyncRef = useRef(true);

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

  const applyResumeToStudio = (resume) => {
    if (!resume) return;
    skipNextSyncRef.current = true;
    setActiveResumeId(resume.id);
    setActiveTitle(resume.title || "Untitled Resume");
    setResumeData(resume.data || emptyResumeData);
    setSelectedTemplateId(resume.templateId || "corporate");
    setThemeColor(resume.themeColor || "#1b365d");
    setFontFamily(resume.fontFamily || "'Inter', sans-serif");
    setFontSize(resume.fontSize || 13);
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
  };

  // Auto-save active resume changes to DB (debounced 500ms)
  useEffect(() => {
    if (!currentUser || !activeResumeId) return;

    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }

    setSyncStatus("saving");
    const timer = setTimeout(async () => {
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
        console.error("Failed to sync resume to DB:", err);
        setSyncStatus("error");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [resumeData, activeTitle, selectedTemplateId, themeColor, fontFamily, fontSize, activeResumeId, currentUser]);

  const handleOpenResume = (id) => {
    const target = resumesList.find((r) => r.id === id);
    if (target) {
      applyResumeToStudio(target);
      setActiveView("studio");
    }
  };

  const handleCreateResume = async (title, useSample) => {
    const res = await api.createResume({ title, useSample });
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
    const fileName = `${candidateName.replace(/\s+/g, "_")}_Resume.pdf`;

    try {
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
        setVaultToast(`"${fileName}" downloaded & archived in PDF Vault.`);
        setTimeout(() => setVaultToast(""), 4500);
      }

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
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
    }, 400);
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#132238] text-[#FAF9F6] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#1B365D] border border-[#B5943C]/60 flex items-center justify-center shadow-lg">
          <FileText className="w-6 h-6 text-[#F5EEDB]" />
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-stone-300">
          <Loader2 className="w-4 h-4 animate-spin text-[#B5943C]" />
          <span className="font-editorial tracking-wide">Opening Resumify Atelier...</span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <AuthGatePage onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-stone-900">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        selectedTemplateId={selectedTemplateId}
        setSelectedTemplateId={setSelectedTemplateId}
        themeColor={themeColor}
        setThemeColor={setThemeColor}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        resumeData={resumeData}
        setResumeData={setResumeData}
        activeResumeTitle={activeTitle}
        setActiveResumeTitle={setActiveTitle}
        resumesCount={resumesList.length}
        pdfsCount={pdfsList.length}
        currentUser={currentUser}
        onLogout={handleLogout}
        onDirectDownload={handleDirectDownload}
        isGeneratingPDF={isGeneratingPDF}
        syncStatus={syncStatus}
        dbHealth={dbHealth}
      />

      {activeView === "studio" && (
        <>
          <div className="no-print lg:hidden flex border-b border-stone-200 bg-[#FAF9F6] p-2 justify-center gap-2">
            <button
              type="button"
              onClick={() => setMobileView("editor")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition ${
                mobileView === "editor"
                  ? "bg-[#1B365D] text-white shadow-xs"
                  : "bg-stone-200/70 text-stone-700"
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
                  ? "bg-[#1B365D] text-white shadow-xs"
                  : "bg-stone-200/70 text-stone-700"
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>

          <main className="flex-1 max-w-[1750px] w-full mx-auto p-3 sm:p-5 flex flex-col lg:flex-row gap-5 overflow-hidden">
            <section
              className={`no-print flex-1 lg:w-[48%] xl:w-[45%] h-full ${
                mobileView === "preview" ? "hidden lg:block" : "block"
              }`}
            >
              <EditorTabs
                resumeData={resumeData}
                setResumeData={setResumeData}
              />
            </section>

            <section
              className={`flex-1 lg:w-[52%] xl:w-[55%] h-full ${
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

      {vaultToast && (
        <div className="no-print fixed bottom-6 right-6 max-w-sm bg-[#132238] text-[#FAF9F6] p-4 rounded-xl shadow-2xl border border-[#B5943C]/60 flex items-start gap-3 z-50">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-white">Downloaded & Archived</p>
            <p className="text-stone-300 mt-0.5">{vaultToast}</p>
          </div>
        </div>
      )}

      {showPrintHint && (
        <div className="no-print fixed bottom-6 left-6 max-w-sm bg-[#132238] text-white p-4 rounded-xl shadow-2xl border border-stone-700 flex items-start gap-3 z-50">
          <Info className="w-5 h-5 text-[#B5943C] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-white">Opening Print Dialog...</p>
            <p className="text-stone-300 mt-1">
              Enable <b>"Background graphics"</b> to preserve accent styling.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
