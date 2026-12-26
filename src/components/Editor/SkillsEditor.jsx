import React, { useState } from "react";
import { Plus, Trash2, X, Tag } from "lucide-react";

export default function SkillsEditor({ skills = [], onChange }) {
  const [newSkillText, setNewSkillText] = useState({});

  const addCategory = () => {
    const newCat = {
      id: "skill-" + Date.now(),
      category: "",
      items: []
    };
    onChange([...skills, newCat]);
  };

  const removeCategory = (id) => {
    onChange(skills.filter((s) => s.id !== id));
  };

  const updateCategoryName = (id, name) => {
    onChange(
      skills.map((s) => (s.id === id ? { ...s, category: name } : s))
    );
  };

  const addSkillItem = (catId, skill) => {
    if (!skill || !skill.trim()) return;
    const trimmed = skill.trim();
    onChange(
      skills.map((s) => {
        if (s.id === catId) {
          const currentItems = Array.isArray(s.items) ? s.items : [];
          if (!currentItems.includes(trimmed)) {
            return { ...s, items: [...currentItems, trimmed] };
          }
        }
        return s;
      })
    );
    setNewSkillText((prev) => ({ ...prev, [catId]: "" }));
  };

  const removeSkillItem = (catId, indexToRemove) => {
    onChange(
      skills.map((s) => {
        if (s.id === catId) {
          const currentItems = Array.isArray(s.items) ? s.items : [];
          return {
            ...s,
            items: currentItems.filter((_, i) => i !== indexToRemove)
          };
        }
        return s;
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Organize your skills into categories.
        </p>
        <button
          type="button"
          onClick={addCategory}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Add Skill Category
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-slate-300 rounded-xl bg-slate-50">
          <Tag className="w-9 h-9 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No skills added</p>
          <button
            type="button"
            onClick={addCategory}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Skill Category
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {skills.map((cat) => {
            const items = Array.isArray(cat.items) ? cat.items : [];
            const inputVal = newSkillText[cat.id] || "";

            return (
              <div key={cat.id} className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={cat.category}
                    onChange={(e) => updateCategoryName(cat.id, e.target.value)}
                    placeholder="Category Name (e.g. Technical Skills)"
                    className="font-semibold text-base sm:text-sm text-slate-900 border-b border-slate-200 focus:border-blue-600 outline-hidden py-1 px-1 bg-transparent flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => removeCategory(cat.id)}
                    className="text-slate-400 hover:text-red-600 p-1 rounded transition"
                    title="Delete category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 min-h-[40px] p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                  {items.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white text-slate-800 border border-slate-300"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() => removeSkillItem(cat.id, idx)}
                        className="text-slate-400 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}

                  {items.length === 0 && (
                    <span className="text-xs text-slate-400 py-1">
                      Type a skill below and press Enter or click Add.
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setNewSkillText({ ...newSkillText, [cat.id]: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        addSkillItem(cat.id, inputVal);
                      }
                    }}
                    placeholder="Type a skill and press Enter..."
                    className="flex-1 px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => addSkillItem(cat.id, inputVal)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
