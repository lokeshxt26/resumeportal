import React, { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { TEMPLATES, TEMPLATE_CATEGORIES } from "./templates";
import TemplateThumbnail from "./TemplateThumbnail";

export default function TemplateGalleryPage({
  selectedTemplateId,
  onSelectTemplate,
  isModal = false
}) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <div className={isModal ? "space-y-5" : "max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8"}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className={isModal ? "text-xl font-bold text-slate-900 dark:text-white" : "font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"}>
            Resume Templates
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Choose from {TEMPLATES.length} editable A4 templates supporting both single-page and two-page layouts. Switching templates preserves all entered details.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {TEMPLATE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition border ${
                  active
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((tpl) => {
          const isSelected = selectedTemplateId === tpl.id;
          return (
            <div
              key={tpl.id}
              className={`group bg-white dark:bg-slate-900 rounded-lg border transition flex flex-col overflow-hidden ${
                isSelected
                  ? "border-blue-700 ring-1 ring-blue-700"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600"
              }`}
            >
              {/* Thumbnail Container */}
              <div className="p-4 bg-slate-100 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 relative">
                <div className="max-w-[185px] mx-auto transition-transform duration-150 group-hover:-translate-y-0.5">
                  <TemplateThumbnail template={tpl} />
                </div>

                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-700 text-white text-[10px] font-semibold">
                    <Check className="w-3 h-3" /> Selected
                  </span>
                )}
                {!isSelected && tpl.badge && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold">
                    {tpl.badge}
                  </span>
                )}
              </div>

              {/* Meta & Action */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                      {tpl.name}
                    </h2>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 shrink-0">
                      {tpl.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tpl.description}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600"
                        style={{ backgroundColor: tpl.defaultPrimary }}
                        title={`Primary: ${tpl.defaultPrimary}`}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600"
                        style={{ backgroundColor: tpl.defaultSecondary }}
                        title={`Secondary: ${tpl.defaultSecondary}`}
                      />
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 ml-0.5">
                        {tpl.colorLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTemplate(tpl)}
                  className={`w-full py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                    isSelected
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                      : "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white"
                  }`}
                >
                  <span>{isSelected ? "Use Selected Template" : "Select Template"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
