import React from "react";
import { Plus, Trash2, Layers } from "lucide-react";

export default function CustomSectionsEditor({ customSections = [], onChange }) {
  const addSection = () => {
    const newSection = {
      id: "custom-" + Date.now(),
      title: "",
      items: []
    };
    onChange([...customSections, newSection]);
  };

  const removeSection = (id) => {
    onChange(customSections.filter((s) => s.id !== id));
  };

  const updateSectionTitle = (id, title) => {
    onChange(
      customSections.map((s) => (s.id === id ? { ...s, title } : s))
    );
  };

  const updateItems = (id, rawText) => {
    const lines = rawText.split("\n");
    onChange(
      customSections.map((s) => (s.id === id ? { ...s, items: lines } : s))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Add custom sections such as Publications, Volunteer Work, or Patents.
        </p>
        <button
          type="button"
          onClick={addSection}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Add Section
        </button>
      </div>

      {customSections.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40">
          <Layers className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-1.5" />
          <p className="text-xs text-slate-500 dark:text-slate-400">No custom sections added</p>
          <button
            type="button"
            onClick={addSection}
            className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            + Add Custom Section
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {customSections.map((sec) => (
            <div key={sec.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={sec.title || ""}
                  onChange={(e) => updateSectionTitle(sec.id, e.target.value)}
                  placeholder="Section Title (e.g. Volunteer Experience)"
                  className="font-semibold text-base sm:text-sm text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 focus:border-blue-600 outline-hidden py-1 px-1 bg-transparent flex-1"
                />
                <button
                  type="button"
                  onClick={() => removeSection(sec.id)}
                  className="text-slate-400 hover:text-red-600 p-1 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Items (One per line)
                </label>
                <textarea
                  rows={4}
                  value={sec.items ? sec.items.join("\n") : ""}
                  onChange={(e) => updateItems(sec.id, e.target.value)}
                  placeholder="Enter each item on a new line..."
                  className="app-input w-full p-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
