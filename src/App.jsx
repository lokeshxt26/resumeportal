import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import TemplateGalleryPage from "./components/TemplateGalleryPage";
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
  normalizeLoadedWorkspace,
  listSavedProjects,
  saveProjectSnapshot,
  deleteSavedProject,
  clearAllLocalData,
  getSavedThemeMode,
  saveThemeMode
} from "./utils/projectStorage";
import { CheckCircle2 } from "lucide-react";

export default function App() {
  const [activePage, setActivePage] = useState("home"); // 'home' | 'templates' | 'resume' | 'portfolio' | 'about' | 'contact'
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

  useEffect(() => {
    document.documentElement.classList.toggle("dark", themeMode === "dark");
    saveThemeMode(themeMode);
  }, [themeMode]);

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

  const handleSelectResumeTemplate = (tpl) => {
    setWorkspace((prev) => ({
      ...prev,
      resumeSettings: {
        ...prev.resumeSettings,
        templateId: tpl.id,
        themeColor: tpl.defaultPrimary,
        secondaryColor: tpl.defaultSecondary
      }
    }));
    handleNavigate("resume");
    showToast(`Applied template: ${tpl.name}`);
  };

  const handleUseResumeInPortfolio = () => {
    setWorkspace((prev) => ({
      ...prev,
      portfolioData: mapResumeToPortfolio(prev.resumeData, prev.portfolioData)
    }));
    showToast("Copied your resume details into Portfolio Builder.");
  };

  const handleSyncPortfolioUrlToResume = (url) => {
    if (!url || !url.trim()) {
      showToast("Enter your Portfolio URL first in Portfolio Builder.");
      return;
    }
    setWorkspace((prev) => ({
      ...prev,
      resumeData: {
        ...prev.resumeData,
        personalInfo: {
          ...prev.resumeData.personalInfo,
          website: url.trim()
        }
      }
    }));
    showToast("Added your Portfolio URL to your Resume.");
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
    const source = proj?.workspace || proj || {};
    setWorkspace(normalizeLoadedWorkspace({ ...source, projectName: source.projectName || proj?.name }));
    setProjectsModalOpen(false);
    showToast(`Loaded "${proj?.name || source.projectName || "project"}".`);
  };

  const handleDeleteProject = (id) => {
    const list = deleteSavedProject(id);
    setSavedProjects(list);
    showToast("Deleted saved project.");
  };

  const handleImportJson = (parsed) => {
    setWorkspace(normalizeLoadedWorkspace(parsed));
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
    <div className="min-h-screen flex flex-col bg-[#f6f7f9] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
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
        <div className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 dark:bg-slate-800 text-white border border-slate-700 px-4 py-2.5 rounded-md shadow-lg flex items-center gap-2 text-xs font-medium max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        {activePage === "home" && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectTemplate={handleSelectResumeTemplate}
          />
        )}

        {activePage === "templates" && (
          <TemplateGalleryPage
            selectedTemplateId={workspace.resumeSettings?.templateId}
            onSelectTemplate={handleSelectResumeTemplate}
          />
        )}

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
            onSyncPortfolioUrlToResume={handleSyncPortfolioUrlToResume}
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
      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 px-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-medium text-slate-700 dark:text-slate-300">ResumePortal</span>
          <div className="flex flex-wrap justify-center gap-5">
            <button type="button" onClick={() => handleNavigate("home")} className="hover:text-slate-900 dark:hover:text-white">Home</button>
            <button type="button" onClick={() => handleNavigate("templates")} className="hover:text-slate-900 dark:hover:text-white">Templates</button>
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
