import React from "react";
import { Plus, Trash2, Globe } from "lucide-react";

export default function LanguagesEditor({ languages = [], onChange }) {
  const addLanguage = () => {
    const newLang = {
      id: "lang-" + Date.now(),
      name: "",
      proficiency: "Fluent / Professional"
    };
    onChange([...languages, newLang]);
  };

  const removeLanguage = (id) => {
    onChange(languages.filter((l) => l.id !== id));
  };

  const updateLang = (id, field, value) => {
    onChange(
      languages.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  };

  const proficiencyLevels = [
    "Native / Bilingual",
    "Fluent / Professional",
    "Professional Working",
    "Conversational",
    "Elementary / Basic"
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Add languages you speak and your proficiency level.
        </p>
        <button
          type="button"
          onClick={addLanguage}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Add Language
        </button>
      </div>

      {languages.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40">
          <Globe className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-1.5" />
          <p className="text-xs text-slate-500 dark:text-slate-400">No languages added</p>
          <button
            type="button"
            onClick={addLanguage}
            className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            + Add Language
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {languages.map((lang) => (
            <div key={lang.id} className="flex flex-col sm:flex-row sm:items-center gap-2.5 bg-white dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
              <input
                type="text"
                value={lang.name || ""}
                onChange={(e) => updateLang(lang.id, "name", e.target.value)}
                placeholder="Language name"
                className="app-input flex-1 px-3 py-2 text-base sm:text-sm rounded-lg"
              />
              <div className="flex items-center gap-2">
                <select
                  value={lang.proficiency || ""}
                  onChange={(e) => updateLang(lang.id, "proficiency", e.target.value)}
                  className="app-input flex-1 sm:flex-none px-2.5 py-2 text-base sm:text-sm rounded-lg"
                >
                  {proficiencyLevels.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeLanguage(lang.id)}
                  className="text-slate-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                  title="Remove language"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
