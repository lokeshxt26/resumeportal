import React from "react";

export default function SummaryEditor({ summary, onChange }) {
  const wordCount = summary ? summary.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap justify-between items-center gap-2 mb-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Professional Summary / Objective
          </label>
          <span className="text-xs text-slate-500">
            {wordCount} words (recommended: 40–70 words)
          </span>
        </div>
        <textarea
          rows={6}
          value={summary || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Summarize your experience, key strengths, and career goals..."
          className="w-full p-3 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white leading-relaxed resize-y"
        />
      </div>

      {summary && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs text-red-600 hover:underline font-medium"
          >
            Clear summary
          </button>
        </div>
      )}
    </div>
  );
}
