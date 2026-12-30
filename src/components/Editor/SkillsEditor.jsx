import React, { useState } from "react";
import { Plus, Trash2, X, Tag, Cpu, Users } from "lucide-react";

function TagGroupEditor({
  title,
  subtitle,
  icon: Icon,
  accentClass,
  items = [],
  onChange,
  placeholder
}) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const clean = draft.trim();
    if (!clean) return;
    const parts = clean
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const merged = [...items];
    for (const part of parts) {
      if (!merged.includes(part)) merged.push(part);
    }
    onChange(merged);
    setDraft("");
  };

  const removeItem = (idx) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
            <Icon className={`w-4 h-4 ${accentClass}`} />
            {title}
          </h4>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
          )}
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {items.length} added
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 min-h-[42px] p-2.5 bg-slate-50 dark:bg-slate-800/70 rounded-lg border border-slate-200 dark:border-slate-700">
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600"
          >
            <span>{item}</span>
            <button
              type="button"
              onClick={() => removeItem(idx)}
              className="text-slate-400 hover:text-red-600 dark:hover:text-red-400"
              aria-label={`Remove ${item}`}
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        {items.length === 0 && (
          <span className="text-xs text-slate-400 dark:text-slate-500 py-1">
            Type skills separated by commas or press Enter to add.
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
          className="app-input flex-1 px-3 py-2 text-base sm:text-sm rounded-lg"
        />
        <button
          type="button"
          onClick={addItem}
          className="px-4 py-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default function SkillsEditor({
  technicalSkills = [],
  softSkills = [],
  skills = [],
  onChangeTechnical,
  onChangeSoft,
  onChangeCategories
}) {
  const [newSkillText, setNewSkillText] = useState({});

  const addCategory = () => {
    const newCat = {
      id: "skill-" + Date.now(),
      category: "",
      items: []
    };
    onChangeCategories([...skills, newCat]);
  };

  const removeCategory = (id) => {
    onChangeCategories(skills.filter((s) => s.id !== id));
  };

  const updateCategoryName = (id, name) => {
    onChangeCategories(
      skills.map((s) => (s.id === id ? { ...s, category: name } : s))
    );
  };

  const addSkillItem = (catId, skill) => {
    if (!skill || !skill.trim()) return;
    const trimmed = skill.trim();
    onChangeCategories(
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
    onChangeCategories(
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
    <div className="space-y-5">
      <TagGroupEditor
        title="Technical Skills"
        subtitle="Languages, frameworks, databases, cloud tools, or core domain skills."
        icon={Cpu}
        accentClass="text-blue-600"
        items={technicalSkills}
        onChange={onChangeTechnical}
        placeholder="Type a technical skill (e.g. TypeScript, SQL, Docker)..."
      />

      <TagGroupEditor
        title="Soft Skills"
        subtitle="Communication, leadership, collaboration, problem-solving skills."
        icon={Users}
        accentClass="text-emerald-600"
        items={softSkills}
        onChange={onChangeSoft}
        placeholder="Type a soft skill (e.g. Team Leadership, Agile Collaboration)..."
      />

      {/* Optional Custom Grouped Skill Categories */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Additional Skill Categories (Optional)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Group specialized skills under custom category headings.
            </p>
          </div>
          <button
            type="button"
            onClick={addCategory}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
          >
            <Plus className="w-4 h-4" />
            Add Skill Category
          </button>
        </div>

        {skills.length === 0 ? (
          <div className="text-center py-5 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40">
            <Tag className="w-7 h-7 text-slate-300 dark:text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No custom categories yet — add one if you want grouped sub-headings.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {skills.map((cat) => {
              const items = Array.isArray(cat.items) ? cat.items : [];
              const inputVal = newSkillText[cat.id] || "";

              return (
                <div
                  key={cat.id}
                  className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-white dark:bg-slate-900/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <input
                      type="text"
                      value={cat.category}
                      onChange={(e) => updateCategoryName(cat.id, e.target.value)}
                      placeholder="Category Name (e.g. Cloud & DevOps)"
                      className="font-semibold text-base sm:text-sm text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 focus:border-blue-600 outline-hidden py-1 px-1 bg-transparent flex-1"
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

                  <div className="flex flex-wrap gap-1.5 min-h-[38px] p-2 bg-slate-50 dark:bg-slate-800/70 rounded-lg border border-slate-200 dark:border-slate-700">
                    {items.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600"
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
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputVal}
                      onChange={(e) =>
                        setNewSkillText({ ...newSkillText, [cat.id]: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === ",") {
                          e.preventDefault();
                          addSkillItem(cat.id, inputVal);
                        }
                      }}
                      placeholder="Type a skill and press Enter..."
                      className="app-input flex-1 px-3 py-2 text-base sm:text-sm rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => addSkillItem(cat.id, inputVal)}
                      className="px-4 py-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition"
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
    </div>
  );
}
