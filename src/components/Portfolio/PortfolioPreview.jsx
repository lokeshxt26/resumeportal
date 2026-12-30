import React, { useState } from "react";
import { Monitor, Tablet, Smartphone, Eye } from "lucide-react";
import { resolvePortfolioTemplate } from "./templates";

export default function PortfolioPreview({
  portfolioData,
  templateId,
  accentColor,
  onDownloadResume
}) {
  const [viewport, setViewport] = useState("desktop"); // 'desktop' | 'tablet' | 'mobile'
  const template = resolvePortfolioTemplate(templateId);
  const TemplateComponent = template.component;

  const widthClass =
    viewport === "mobile"
      ? "max-w-[380px]"
      : viewport === "tablet"
      ? "max-w-[768px]"
      : "w-full";

  return (
    <div className="flex flex-col h-full bg-slate-200/70 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Live Preview Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
            {template.name}
          </span>
        </div>

        <div className="hidden sm:flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={`p-1.5 rounded text-xs flex items-center gap-1 transition ${
              viewport === "desktop"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
            title="Desktop preview"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewport("tablet")}
            className={`p-1.5 rounded text-xs flex items-center gap-1 transition ${
              viewport === "tablet"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
            title="Tablet preview"
          >
            <Tablet className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            className={`p-1.5 rounded text-xs flex items-center gap-1 transition ${
              viewport === "mobile"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
            title="Mobile preview"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Preview Viewport */}
      <div className="flex-1 overflow-auto p-3 sm:p-4 lg:max-h-[calc(100vh-195px)] flex justify-center items-start">
        <div className={`${widthClass} w-full rounded-xl overflow-hidden shadow-lg border border-slate-300/70 dark:border-slate-700 bg-white transition-all duration-200`}>
          <TemplateComponent
            data={portfolioData}
            accentColor={accentColor}
            onDownloadResume={onDownloadResume}
          />
        </div>
      </div>
    </div>
  );
}
