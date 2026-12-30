import React from "react";
import { FileText, Globe, Shield, Layers, ArrowRight } from "lucide-react";

export default function AboutPage({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          About ResumePortal
        </span>
        <h1 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          A Privacy-First Resume & Portfolio Platform
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          ResumePortal combines a structured A4 Resume Builder and a no-code Portfolio Website Generator in a single workspace. You can start immediately without creating an account, customize your design, and export production-ready files.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h2 className="font-bold text-base text-slate-900 dark:text-white">A4 Resume Precision</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Choose between Single Page (A4) for freshers or Two Page (A4) for experienced professionals. Built-in overflow detection alerts you when content exceeds page bounds without deleting your text.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Globe className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="font-bold text-base text-slate-900 dark:text-white">Real Static Website ZIP</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Every portfolio template compiles into clean semantic HTML, CSS, JavaScript, extracted image assets, and a README guide—ready to deploy on GitHub Pages, Netlify, or Vercel.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="font-bold text-base text-slate-900 dark:text-white">Local-Only Data Control</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Your personal data stays in your browser storage and is never sent to external servers unnecessarily. Export your project as JSON anytime for permanent backup.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Layers className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h2 className="font-bold text-base text-slate-900 dark:text-white">Seamless Cross-Sync</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Fill your Resume once and click "Use My Resume Details" inside Portfolio Builder to populate your personal profile, skills, projects, and experience automatically.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate("resume")}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-2 transition"
        >
          <span>Go to Resume Builder</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate("portfolio")}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-sm font-semibold flex items-center gap-2 transition"
        >
          <span>Go to Portfolio Builder</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
