import React from "react";
import { Target, FileText } from "lucide-react";

export default function SummaryEditor({
  careerObjective = "",
  summary = "",
  onChangeObjective,
  onChangeSummary
}) {
  const objWords = careerObjective ? careerObjective.trim().split(/\s+/).filter(Boolean).length : 0;
  const sumWords = summary ? summary.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="space-y-6">
      {/* Career Objective */}
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-blue-600" />
            Career Objective (Recommended for freshers / graduates)
          </label>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {objWords} words
          </span>
        </div>
        <textarea
          rows={3}
          value={careerObjective}
          onChange={(e) => onChangeObjective(e.target.value)}
          placeholder="State your target role, core strengths, and what you aim to contribute to an organization..."
          className="app-input w-full p-3 text-base sm:text-sm rounded-lg leading-relaxed resize-y"
        />
        {careerObjective && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onChangeObjective("")}
              className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium"
            >
              Clear career objective
            </button>
          </div>
        )}
      </div>

      {/* Professional Summary */}
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 space-y-2.5">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-indigo-600" />
            Professional Summary (Recommended for experienced candidates)
          </label>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {sumWords} words (recommended: 40–70 words)
          </span>
        </div>
        <textarea
          rows={5}
          value={summary}
          onChange={(e) => onChangeSummary(e.target.value)}
          placeholder="Summarize your years of experience, key technical achievements, and measurable impact..."
          className="app-input w-full p-3 text-base sm:text-sm rounded-lg leading-relaxed resize-y"
        />
        {summary && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onChangeSummary("")}
              className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium"
            >
              Clear summary
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
