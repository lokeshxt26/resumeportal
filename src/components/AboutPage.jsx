import React from "react";
import { ArrowRight } from "lucide-react";

export default function AboutPage({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          About ResumePortal
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          ResumePortal is a focused career-document platform combining a customizable A4 Resume Builder and a static Portfolio Website Generator in one browser-based workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="p-5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <h2 className="font-semibold text-sm text-slate-900 dark:text-white">Accurate A4 Formatting</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Every resume template supports single-page and two-page A4 dimensions with live height checks so no text is silently cut off or removed.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <h2 className="font-semibold text-sm text-slate-900 dark:text-white">Real Clickable Links</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            GitHub, LinkedIn, Instagram, YouTube, website, project, email, and phone links are normalized, validated, and embedded as real annotations in exported PDFs.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <h2 className="font-semibold text-sm text-slate-900 dark:text-white">Standalone Portfolio Export</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Export your portfolio as clean HTML, CSS, JavaScript, extracted image assets, a linked printable resume, and deployment instructions for GitHub Pages, Netlify, or Vercel.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <h2 className="font-semibold text-sm text-slate-900 dark:text-white">Local-First Privacy</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Start building immediately with no sign-up or account walls. All data stays in your browser with full JSON export and import support.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate("templates")}
          className="px-4 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold flex items-center gap-2 transition"
        >
          <span>Browse Templates</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate("portfolio")}
          className="px-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold flex items-center gap-2 transition"
        >
          <span>Open Portfolio Builder</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
