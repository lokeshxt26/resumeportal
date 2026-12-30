import React, { useState } from "react";
import { Trophy, Heart, Plus, Trash2 } from "lucide-react";

export default function AchievementsHobbiesEditor({
  achievements = [],
  hobbies = [],
  onChangeAchievements,
  onChangeHobbies
}) {
  const [hobbyDraft, setHobbyDraft] = useState("");

  const addAchievement = () => {
    onChangeAchievements([
      ...achievements,
      { id: "ach-" + Date.now(), title: "", issuer: "", date: "", description: "" }
    ]);
  };

  const updateAchievement = (id, field, value) => {
    onChangeAchievements(
      achievements.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const removeAchievement = (id) => {
    onChangeAchievements(achievements.filter((item) => item.id !== id));
  };

  const addHobby = () => {
    const clean = hobbyDraft.trim();
    if (!clean) return;
    if (!hobbies.includes(clean)) {
      onChangeHobbies([...hobbies, clean]);
    }
    setHobbyDraft("");
  };

  const removeHobby = (idx) => {
    onChangeHobbies(hobbies.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6">
      {/* Achievements */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              Achievements & Awards
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Add hackathons, scholarships, honors, or measurable milestones.
            </p>
          </div>
          <button
            type="button"
            onClick={addAchievement}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
          >
            <Plus className="w-4 h-4" />
            Add Achievement
          </button>
        </div>

        {achievements.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40">
            <Trophy className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-1.5" />
            <p className="text-xs text-slate-500 dark:text-slate-400">No achievements added yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {achievements.map((ach, idx) => (
              <div
                key={ach.id}
                className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Achievement #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeAchievement(ach.id)}
                    className="text-slate-400 hover:text-red-600 p-1 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={ach.title || ""}
                    onChange={(e) => updateAchievement(ach.id, "title", e.target.value)}
                    placeholder="Achievement title"
                    className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                  <input
                    type="text"
                    value={ach.issuer || ""}
                    onChange={(e) => updateAchievement(ach.id, "issuer", e.target.value)}
                    placeholder="Organization or event (optional)"
                    className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                  />
                </div>

                <input
                  type="text"
                  value={ach.date || ""}
                  onChange={(e) => updateAchievement(ach.id, "date", e.target.value)}
                  placeholder="Year or Date (optional)"
                  className="app-input w-full px-3 py-2 text-base sm:text-sm rounded-lg"
                />

                <textarea
                  rows={2}
                  value={ach.description || ""}
                  onChange={(e) => updateAchievement(ach.id, "description", e.target.value)}
                  placeholder="Brief description of the achievement (optional)..."
                  className="app-input w-full p-2.5 text-base sm:text-sm rounded-lg"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hobbies (Optional) */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-500" />
            Hobbies & Interests (Optional)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Leave empty if you prefer a strictly work-focused layout.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 min-h-[40px] p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">
          {hobbies.map((hobby, idx) => (
            <span
              key={`${hobby}-${idx}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600"
            >
              <span>{hobby}</span>
              <button
                type="button"
                onClick={() => removeHobby(idx)}
                className="text-slate-400 hover:text-red-600"
              >
                ×
              </button>
            </span>
          ))}
          {hobbies.length === 0 && (
            <span className="text-xs text-slate-400 dark:text-slate-500 py-1">
              No hobbies added.
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={hobbyDraft}
            onChange={(e) => setHobbyDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addHobby();
              }
            }}
            placeholder="Add an interest or hobby and press Enter..."
            className="app-input flex-1 px-3 py-2 text-base sm:text-sm rounded-lg"
          />
          <button
            type="button"
            onClick={addHobby}
            className="px-4 py-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
