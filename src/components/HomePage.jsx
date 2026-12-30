import React from "react";
import {
  FileText, Globe, ArrowRight, CheckCircle2, Layers,
  Download, Package, Link2, Sparkles, Shield
} from "lucide-react";

export default function HomePage({ onNavigate }) {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>No Sign-Up Required — Start Building Immediately</span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Build Your{" "}
          <span className="text-blue-600 dark:text-blue-400">Resume</span> &{" "}
          <span className="text-indigo-600 dark:text-indigo-400">Portfolio Website</span>{" "}
          in Minutes
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Create ATS-friendly single-page or two-page A4 resumes, export print-ready PDFs, and generate a complete personal portfolio website ready to host anywhere—with seamless integration between both.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate("resume")}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm flex items-center gap-2 transition active:scale-[0.99]"
          >
            <FileText className="w-4 h-4" />
            <span>Open Resume Builder</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate("portfolio")}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm shadow-sm flex items-center gap-2 transition active:scale-[0.99]"
          >
            <Globe className="w-4 h-4" />
            <span>Open Portfolio Builder</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Two Main Feature Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Resume Builder */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                1-Page & 2-Page A4
              </span>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Resume Builder
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                Craft an ATS-compliant resume with Career Objective, Summary, Education, Technical & Soft Skills, Experience, Projects, Certifications, Achievements, and Hobbies.
              </p>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>5 switchable templates: Modern, Classic Corporate, Minimal, Creative, ATS-Friendly</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Live split-screen preview with automatic overflow warning</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>High-quality A4 PDF download & selectable vector PDF printing</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("resume")}
            className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
          >
            <span>Start Building Resume</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 2: Portfolio Builder */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Export Complete Website ZIP
              </span>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Portfolio Builder
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                Generate a complete personal portfolio website without writing code. Showcase your skills, project gallery, services, and social links with live preview.
              </p>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>5 responsive themes: Modern Dev, Dark Futuristic, Minimal, Creative, Corporate</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>1-click "Use My Resume Details" integration & Resume Download button</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>Download full HTML, CSS, JS, assets & deployment README as a ZIP</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("portfolio")}
            className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
          >
            <span>Start Building Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Link2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Unified Integration</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Sync personal info, skills, projects, and links between Resume and Portfolio in one click.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">10 Total Templates</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Switch freely across 5 Resume templates and 5 Portfolio templates without losing any data.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Download className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">PDF & Website ZIP</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Export crisp A4 PDF resumes and complete static portfolio websites ready for GitHub Pages or Netlify.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <Shield className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Privacy-First Local Save</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Your data stays in your browser with Save/Load projects and JSON backup—no external tracking.
          </p>
        </div>
      </section>
    </div>
  );
}
