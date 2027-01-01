import React from "react";
import {
  FileText, Globe, ArrowRight, Check, LayoutGrid, Download, Link2, FolderOpen
} from "lucide-react";
import { TEMPLATES } from "./templates";
import TemplateThumbnail from "./TemplateThumbnail";

export default function HomePage({ onNavigate, onSelectTemplate }) {
  const featured = TEMPLATES.slice(0, 6);

  return (
    <div className="w-full">
      {/* Grounded Editorial Hero */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Create structured A4 resumes and personal portfolio websites.
            </h1>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Build your resume with 12 editable templates, customize colors and section order, export clean A4 PDFs with working hyperlinks, and publish a standalone portfolio ZIP — directly in your browser without creating an account.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("templates")}
                className="px-5 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold text-sm flex items-center gap-2 transition"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Browse Resume Templates</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("portfolio")}
                className="px-5 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm flex items-center gap-2 transition"
              >
                <Globe className="w-4 h-4" />
                <span>Open Portfolio Builder</span>
              </button>
            </div>

            <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                12 resume templates
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                5 portfolio templates
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                1 & 2 page A4 export
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                No sign-up required
              </span>
            </div>
          </div>

          {/* Real Template Miniature Showcase */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 sm:p-5 bg-[#f6f7f9] dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              {featured.slice(0, 3).map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onSelectTemplate(tpl)}
                  className="text-left group space-y-2"
                >
                  <div className="transition-transform duration-150 group-hover:-translate-y-0.5">
                    <TemplateThumbnail template={tpl} />
                  </div>
                  <div className="text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate group-hover:text-blue-700 dark:group-hover:text-blue-400">
                    {tpl.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Template Gallery Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Professional Resume Designs
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Start with a clean layout built for clarity, accurate A4 formatting, and clickable PDF links.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("templates")}
            className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>View all {TEMPLATES.length} templates</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelectTemplate(tpl)}
              className="group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 rounded-lg p-2.5 space-y-2 transition"
            >
              <TemplateThumbnail template={tpl} />
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {tpl.name}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: tpl.defaultPrimary }} />
                  <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: tpl.defaultSecondary }} />
                  <span className="text-[10px] text-slate-500 truncate">{tpl.category}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Core Modules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-lg p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <FileText className="w-5 h-5 text-slate-800 dark:text-slate-200" />
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Single & Two-Page A4
                </span>
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Resume Builder
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Edit personal info, career objective, summary, education, skills, work experience, projects, certifications, languages, and achievements with an instant A4 live preview.
                </p>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Custom primary & secondary colors, fonts, font size, and section order</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Clickable GitHub, LinkedIn, website, email, phone, and project links in PDF</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Automatic page-height indicator with zero silent content trimming</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("resume")}
              className="w-full py-2.5 px-4 rounded-md bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <span>Open Resume Builder</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-lg p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Globe className="w-5 h-5 text-slate-800 dark:text-slate-200" />
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Static HTML / CSS / JS ZIP
                </span>
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Portfolio Builder
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Reuse your resume data in one click, showcase projects with uploaded screenshots, preview desktop/tablet/mobile views, and download a ready-to-host website ZIP.
                </p>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>5 responsive templates: Modern Developer, Dark Futuristic, Minimal, Creative, Corporate</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Working GitHub, LinkedIn, Instagram, YouTube, email, and live project links</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Includes printable resume page, extracted image assets, and deployment guide</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("portfolio")}
              className="w-full py-2.5 px-4 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <span>Open Portfolio Builder</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Capabilities Strip */}
      <section className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-1.5">
            <Link2 className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Connected Workflow</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Reuse personal details, skills, education, and projects seamlessly between resume and portfolio.
            </p>
          </div>

          <div className="space-y-1.5">
            <Download className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Clickable PDF Export</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Exports crisp A4 PDFs with embedded link annotations so profiles and project URLs stay clickable.
            </p>
          </div>

          <div className="space-y-1.5">
            <LayoutGrid className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">17 Total Templates</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Switch between 12 resume layouts and 5 portfolio websites anytime without retyping data.
            </p>
          </div>

          <div className="space-y-1.5">
            <FolderOpen className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Local Save & Backup</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              No login required. Save multiple snapshots locally or export and import JSON backups anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
