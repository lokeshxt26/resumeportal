import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import ResumeBuilderView from "./components/ResumeBuilderView";
import PortfolioBuilderView from "./components/Portfolio/PortfolioBuilderView";
import ProjectsModal from "./components/ProjectsModal";
import { createBlankResumeData } from "./data/initialData";
import { createBlankPortfolioData, mapResumeToPortfolio } from "./data/portfolioData";
import {
  getDefaultWorkspace,
  loadActiveWorkspace,
  saveActiveWorkspace,
  listSavedProjects,
  saveProjectSnapshot,
  deleteSavedProject,
  clearAllLocalData,
  getSavedThemeMode,
  saveThemeMode
} from "./utils/projectStorage";
import { CheckCircle2 } from "lucide-react";

export default function App() {
  const [activePage, setActivePage] = useState("home"); // 'home' | 'resume' | 'portfolio' | 'about' | 'contact'
  const [themeMode, setThemeMode] = useState(() => getSavedThemeMode());
  const [workspace, setWorkspace] = useState(() => loadActiveWorkspace());
  const [savedProjects, setSavedProjects] = useState(() => listSavedProjects());
  const [projectsModalOpen, setProjectsModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? "" : prev));
    }, 4000);
  };

  // Apply Light / Dark class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", themeMode === "dark");
    saveThemeMode(themeMode);
  }, [themeMode]);

  // Persist active workspace draft locally as user edits
  useEffect(() => {
    saveActiveWorkspace(workspace);
  }, [workspace]);

  const toggleThemeMode = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUseResumeInPortfolio = () => {
    setWorkspace((prev) => ({
      ...prev,
      portfolioData: mapResumeToPortfolio(prev.resumeData, prev.portfolioData)
    }));
    showToast("Copied your Resume details into Portfolio Builder.");
  };

  const handleResetResume = () => {
    if (window.confirm("Clear all entered Resume Builder fields?")) {
      setWorkspace((prev) => ({
        ...prev,
        resumeData: createBlankResumeData()
      }));
      showToast("Resume Builder cleared.");
    }
  };

  const handleResetPortfolio = () => {
    if (window.confirm("Clear all entered Portfolio Builder fields?")) {
      setWorkspace((prev) => ({
        ...prev,
        portfolioData: createBlankPortfolioData()
      }));
      showToast("Portfolio Builder cleared.");
    }
  };

  const handleSaveProject = (name) => {
    const updated = { ...workspace, projectName: name };
    setWorkspace(updated);
    const list = saveProjectSnapshot(name, updated);
    setSavedProjects(list);
    showToast(`Saved "${name}" locally.`);
  };

  const handleLoadProject = (proj) => {
    const def = getDefaultWorkspace();
    const source = proj?.workspace || proj || {};
    setWorkspace({
      projectName: source.projectName || proj?.name || def.projectName,
      resumeData: { ...def.resumeData, ...(source.resumeData || {}) },
      resumeSettings: { ...def.resumeSettings, ...(source.resumeSettings || {}) },
      portfolioData: { ...def.portfolioData, ...(source.portfolioData || {}) },
      portfolioSettings: { ...def.portfolioSettings, ...(source.portfolioSettings || {}) }
    });
    setProjectsModalOpen(false);
    showToast(`Loaded "${proj?.name || source.projectName || "project"}".`);
  };

  const handleDeleteProject = (id) => {
    const list = deleteSavedProject(id);
    setSavedProjects(list);
    showToast("Deleted saved project.");
  };

  const handleImportJson = (parsed) => {
    const def = getDefaultWorkspace();
    setWorkspace({
      projectName: parsed.projectName || def.projectName,
      resumeData: { ...def.resumeData, ...(parsed.resumeData || {}) },
      resumeSettings: { ...def.resumeSettings, ...(parsed.resumeSettings || {}) },
      portfolioData: { ...def.portfolioData, ...(parsed.portfolioData || {}) },
      portfolioSettings: { ...def.portfolioSettings, ...(parsed.portfolioSettings || {}) }
    });
    showToast("Imported project JSON successfully.");
  };

  const handleClearAllLocalData = () => {
    clearAllLocalData();
    setWorkspace(getDefaultWorkspace());
    setSavedProjects([]);
    setProjectsModalOpen(false);
    showToast("All locally saved projects and drafts cleared.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigate}
        themeMode={themeMode}
        toggleThemeMode={toggleThemeMode}
        onOpenProjects={() => setProjectsModalOpen(true)}
        savedCount={savedProjects.length}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 dark:bg-slate-800 text-white border border-slate-700 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 text-xs font-medium max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        {activePage === "home" && <HomePage onNavigate={handleNavigate} />}

        {activePage === "resume" && (
          <ResumeBuilderView
            resumeData={workspace.resumeData}
            setResumeData={(data) =>
              setWorkspace((prev) => ({ ...prev, resumeData: data }))
            }
            resumeSettings={workspace.resumeSettings}
            setResumeSettings={(settings) =>
              setWorkspace((prev) => ({ ...prev, resumeSettings: settings }))
            }
            onResetResume={handleResetResume}
            onOpenProjects={() => setProjectsModalOpen(true)}
            onGoToPortfolio={() => handleNavigate("portfolio")}
            onUseResumeInPortfolio={handleUseResumeInPortfolio}
            showToast={showToast}
          />
        )}

        {activePage === "portfolio" && (
          <PortfolioBuilderView
            portfolioData={workspace.portfolioData}
            setPortfolioData={(data) =>
              setWorkspace((prev) => ({ ...prev, portfolioData: data }))
            }
            portfolioSettings={workspace.portfolioSettings}
            setPortfolioSettings={(settings) =>
              setWorkspace((prev) => ({ ...prev, portfolioSettings: settings }))
            }
            resumeData={workspace.resumeData}
            onUseResumeDetails={handleUseResumeInPortfolio}
            onResetPortfolio={handleResetPortfolio}
            onOpenProjects={() => setProjectsModalOpen(true)}
            onGoToResume={() => handleNavigate("resume")}
            showToast={showToast}
          />
        )}

        {activePage === "about" && <AboutPage onNavigate={handleNavigate} />}

        {activePage === "contact" && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 py-6 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>ResumePortal — Resume & Portfolio Builder</span>
          <div className="flex flex-wrap justify-center gap-4">
            <button type="button" onClick={() => handleNavigate("home")} className="hover:text-slate-900 dark:hover:text-white">Home</button>
            <button type="button" onClick={() => handleNavigate("resume")} className="hover:text-slate-900 dark:hover:text-white">Resume Builder</button>
            <button type="button" onClick={() => handleNavigate("portfolio")} className="hover:text-slate-900 dark:hover:text-white">Portfolio Builder</button>
            <button type="button" onClick={() => handleNavigate("about")} className="hover:text-slate-900 dark:hover:text-white">About</button>
            <button type="button" onClick={() => handleNavigate("contact")} className="hover:text-slate-900 dark:hover:text-white">Contact</button>
          </div>
        </div>
      </footer>

      <ProjectsModal
        isOpen={projectsModalOpen}
        onClose={() => setProjectsModalOpen(false)}
        workspace={workspace}
        savedProjects={savedProjects}
        onSaveProject={handleSaveProject}
        onLoadProject={handleLoadProject}
        onDeleteProject={handleDeleteProject}
        onClearAllData={handleClearAllLocalData}
        onImportJson={handleImportJson}
      />
    </div>
  );
}
