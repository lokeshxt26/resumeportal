import React from "react";

/**
 * Renders an accurate, clean miniature HTML/CSS schematic preview of each resume template.
 * Uses pure geometric blocks matching each template's real colors, layout, photo frame,
 * and timeline accents — without any fake names, emails, or stock photos.
 */
export default function TemplateThumbnail({ template, className = "" }) {
  const p = template.defaultPrimary;
  const s = template.defaultSecondary;
  const type = template.previewType;

  const Line = ({ w = "100%", h = 3, color = "#cbd5e1", className: cls = "" }) => (
    <div
      className={`rounded-full ${cls}`}
      style={{ width: w, height: `${h}px`, backgroundColor: color }}
    />
  );

  const renderLayout = () => {
    switch (type) {
      case "header-sidebar-circle":
        return (
          <div className="w-full h-full flex flex-col bg-white">
            <div className="h-[20%] w-full flex items-center" style={{ backgroundColor: p }}>
              <div className="w-[34%]" />
              <div className="flex-1 px-2.5 space-y-1.5">
                <Line w="72%" h={6} color="#ffffff" />
                <Line w="44%" h={3} color="#cbd5e1" />
              </div>
            </div>
            <div className="flex-1 flex">
              <div className="w-[34%] bg-[#eceff2] p-2 relative space-y-2.5 border-r border-slate-200">
                <div className="w-10 h-10 rounded-full bg-white p-0.5 mx-auto -mt-7 shadow-xs">
                  <div className="w-full h-full rounded-full bg-slate-300" />
                </div>
                <div className="space-y-1">
                  <Line w="60%" h={3} color={p} />
                  <Line w="90%" h={2} color="#94a3b8" />
                  <Line w="80%" h={2} color="#94a3b8" />
                  <Line w="70%" h={2} color="#94a3b8" />
                </div>
                <div className="space-y-1">
                  <Line w="50%" h={3} color={p} />
                  <Line w="85%" h={2} color="#94a3b8" />
                  <Line w="75%" h={2} color="#94a3b8" />
                  <Line w="80%" h={2} color="#94a3b8" />
                </div>
              </div>
              <div className="flex-1 p-3 space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: p }} />
                      <Line w="52%" h={3.5} color={p} />
                    </div>
                    <div className="ml-1.5 pl-2.5 border-l border-slate-300 space-y-1">
                      <Line w="92%" h={2.2} color="#64748b" />
                      <Line w="82%" h={2} color="#cbd5e1" />
                      <Line w="70%" h={2} color="#cbd5e1" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "green-gold-pills":
        return (
          <div className="w-full h-full flex bg-white">
            <div className="w-[36%] p-2.5 relative space-y-3" style={{ backgroundColor: p }}>
              <div className="w-1.5 h-8 rounded-b-full absolute top-0 left-2" style={{ backgroundColor: s }} />
              <div className="w-11 h-11 rounded-full p-[2px] mx-auto mt-1" style={{ backgroundColor: s }}>
                <div className="w-full h-full rounded-full bg-emerald-100/60" />
              </div>
              <div className="space-y-1">
                <Line w="58%" h={3} color={s} />
                <Line w="85%" h={2} color="rgba(255,255,255,0.6)" />
                <Line w="75%" h={2} color="rgba(255,255,255,0.6)" />
              </div>
              <div className="space-y-1.5">
                <Line w="45%" h={3} color={s} />
                {[82, 68, 90, 74].map((w, i) => (
                  <div key={i} className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${w}%`, backgroundColor: s }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-3 space-y-3 relative">
              <div className="space-y-1.5 pb-1">
                <Line w="72%" h={6.5} color="#0f172a" />
                <Line w="48%" h={3} color="#64748b" />
              </div>
              {[0, 1].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="h-3.5 w-[72%] rounded-full" style={{ backgroundColor: s }} />
                  <div className="space-y-1 pl-1">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s }} />
                      <Line w="65%" h={2.5} color="#334155" />
                    </div>
                    <Line w="88%" h={2} color="#cbd5e1" className="ml-3" />
                    <Line w="76%" h={2} color="#cbd5e1" className="ml-3" />
                  </div>
                </div>
              ))}
              <div className="w-1.5 h-6 rounded-t-full absolute bottom-0 right-2" style={{ backgroundColor: s }} />
            </div>
          </div>
        );

      case "black-yellow-diag":
        return (
          <div className="w-full h-full flex bg-white relative overflow-hidden">
            <div className="w-[35%] relative flex flex-col p-2" style={{ backgroundColor: p }}>
              <div
                className="absolute top-0 left-0 w-full h-[30%]"
                style={{ backgroundColor: s, clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />
              <div className="w-10 h-10 rounded-full bg-white p-0.5 mx-auto mt-2 relative z-10">
                <div className="w-full h-full rounded-full bg-slate-300" />
              </div>
              <div className="flex-1 relative pl-2.5 mt-3 space-y-2.5">
                <span className="absolute left-0.5 top-0 bottom-1 w-[1.5px]" style={{ backgroundColor: s }} />
                <div className="space-y-1">
                  <Line w="62%" h={3} color="#ffffff" />
                  <Line w="88%" h={2} color="rgba(255,255,255,0.5)" />
                  <Line w="72%" h={2} color="rgba(255,255,255,0.5)" />
                </div>
                <div className="space-y-1">
                  <Line w="56%" h={3} color="#ffffff" />
                  <Line w="82%" h={2} color={s} />
                  <Line w="76%" h={2} color="rgba(255,255,255,0.5)" />
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col relative">
              <div className="mt-4 bg-slate-100 px-3 py-2 border-l-2 space-y-1" style={{ borderColor: s }}>
                <div className="flex gap-1">
                  <Line w="34%" h={5.5} color="#0f172a" />
                  <Line w="30%" h={5.5} color={s} />
                </div>
                <Line w="48%" h={2.5} color="#64748b" />
              </div>
              <div className="ml-3 mr-2 mt-3 pl-2.5 border-l border-slate-300 space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="space-y-1 relative">
                    <span className="w-2 h-2 rounded-full absolute -left-[14.5px] top-0" style={{ backgroundColor: s }} />
                    <Line w="55%" h={3} color="#0f172a" />
                    <Line w="90%" h={2} color="#cbd5e1" />
                    <Line w="78%" h={2} color="#cbd5e1" />
                  </div>
                ))}
              </div>
              <div
                className="w-7 h-7 absolute bottom-0 right-0"
                style={{ backgroundColor: s, clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
              />
            </div>
          </div>
        );

      case "brown-dumbbell":
        return (
          <div className="w-full h-full flex bg-white">
            <div className="w-[37%] p-2.5 space-y-3" style={{ backgroundColor: p }}>
              <div className="w-11 h-11 rounded-full bg-white p-0.5 mx-auto">
                <div className="w-full h-full rounded-full bg-stone-300" />
              </div>
              <div className="space-y-1">
                <Line w="60%" h={3} color="#ffffff" />
                <Line w="90%" h={2} color="rgba(255,255,255,0.5)" />
                <Line w="84%" h={2} color="rgba(255,255,255,0.5)" />
                <Line w="72%" h={2} color="rgba(255,255,255,0.5)" />
              </div>
              <div className="space-y-1">
                <Line w="50%" h={3} color="#ffffff" />
                <Line w="76%" h={2} color="rgba(255,255,255,0.65)" />
                <Line w="68%" h={2} color="rgba(255,255,255,0.65)" />
                <Line w="82%" h={2} color="rgba(255,255,255,0.65)" />
              </div>
            </div>
            <div className="flex-1 p-3 space-y-3">
              <div className="space-y-1">
                <Line w="58%" h={6} color="#1f2937" />
                <Line w="44%" h={6} color="#1f2937" />
                <Line w="52%" h={2.5} color={s} />
              </div>
              {[0, 1].map((i) => (
                <div key={i} className="space-y-2">
                  <Line w="54%" h={3.5} color={p} />
                  <div className="flex gap-2">
                    <div className="flex flex-col items-center pt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p }} />
                      <span className="w-px h-5" style={{ backgroundColor: p }} />
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p }} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Line w="42%" h={2.2} color="#1e293b" />
                      <Line w="80%" h={2.4} color={s} />
                      <Line w="92%" h={2} color="#cbd5e1" />
                      <Line w="75%" h={2} color="#cbd5e1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "blue-ribbons":
        return (
          <div className="w-full h-full flex bg-white relative overflow-hidden">
            <div className="w-[36%] py-2.5 px-2 space-y-2.5 border-r-2" style={{ backgroundColor: p, borderColor: s }}>
              <div className="w-10 h-10 rounded-full p-0.5 border mx-auto" style={{ borderColor: s }}>
                <div className="w-full h-full rounded-full bg-sky-100/70" />
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-1">
                  <div
                    className="h-3 w-[88%] -ml-0.5"
                    style={{ backgroundColor: s, clipPath: "polygon(0 0, 86% 0, 100% 100%, 0% 100%)" }}
                  />
                  <div className="h-1.5 w-full bg-white/15 rounded-xs overflow-hidden">
                    <div className="h-full" style={{ width: `${70 + i * 10}%`, backgroundColor: s }} />
                  </div>
                  <Line w="80%" h={2} color="rgba(255,255,255,0.55)" />
                </div>
              ))}
            </div>
            <div className="flex-1 p-3 space-y-3 relative">
              <div
                className="w-14 h-9 absolute top-0 right-0 opacity-85"
                style={{ backgroundColor: s, borderBottomLeftRadius: "100%" }}
              />
              <div className="space-y-1 relative z-10">
                <div className="flex gap-1">
                  <Line w="34%" h={5.5} color="#0f172a" />
                  <Line w="32%" h={5.5} color={s} />
                </div>
                <Line w="48%" h={2.5} color="#64748b" />
                <div className="w-6 h-[1.5px]" style={{ backgroundColor: s }} />
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full border shrink-0" style={{ borderColor: s }} />
                    <div className="flex-1 border-b pb-0.5" style={{ borderColor: s }}>
                      <Line w="50%" h={2.8} color={p} />
                    </div>
                  </div>
                  <div className="ml-4 space-y-1">
                    <Line w="90%" h={2} color="#cbd5e1" />
                    <Line w="72%" h={2} color="#cbd5e1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "mono-intersect":
        return (
          <div className="w-full h-full flex bg-white">
            <div className="w-[34%] pt-2 pl-2 flex flex-col">
              <div className="flex-1 flex flex-col" style={{ backgroundColor: p }}>
                <div className="w-full h-11 bg-slate-400" />
                <div className="p-2 space-y-2.5">
                  <div className="space-y-1">
                    <Line w="65%" h={2.5} color="#ffffff" />
                    <Line w="88%" h={2} color="rgba(255,255,255,0.45)" />
                    <Line w="72%" h={2} color="rgba(255,255,255,0.45)" />
                  </div>
                  <div className="space-y-1.5">
                    <Line w="52%" h={2.5} color="#ffffff" />
                    {[72, 90, 56].map((w, i) => (
                      <div key={i} className="flex items-center">
                        <div className="flex-1 h-[1.5px] bg-white/30 relative">
                          <div className="h-full bg-white" style={{ width: `${w}%` }} />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-white absolute -top-[2px]"
                            style={{ left: `${w - 5}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 pt-4 flex flex-col">
              <div className="px-3 py-2.5 space-y-1" style={{ backgroundColor: p }}>
                <Line w="76%" h={5.5} color="#ffffff" />
                <Line w="48%" h={2.5} color="#a3a3a3" />
              </div>
              <div className="p-3 space-y-2.5">
                {[0, 1].map((i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="inline-block border-b pb-0.5 w-[55%]" style={{ borderColor: p }}>
                      <Line w="85%" h={3} color={p} />
                    </div>
                    <div className="pl-2 border-l border-slate-400 space-y-1">
                      <Line w="92%" h={2} color="#64748b" />
                      <Line w="80%" h={2} color="#cbd5e1" />
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <Line w="90%" h={2} color={p} />
                  <Line w="80%" h={2} color={p} />
                </div>
              </div>
            </div>
          </div>
        );

      case "timeline-spine":
        return (
          <div className="w-full h-full bg-white p-3.5 flex flex-col gap-3">
            <div className="pb-2 border-b-2 flex items-center gap-2.5" style={{ borderColor: p }}>
              <div className="w-8 h-8 rounded-full bg-slate-200 border" style={{ borderColor: p }} />
              <div className="flex-1 space-y-1">
                <Line w="65%" h={5.5} color={p} />
                <Line w="42%" h={2.5} color="#64748b" />
                <Line w="85%" h={2} color="#cbd5e1" />
              </div>
            </div>
            <div className="pl-3 space-y-3 border-l-2 flex-1" style={{ borderColor: `${s}66` }}>
              {[0, 1, 2].map((i) => (
                <div key={i} className="relative space-y-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full absolute -left-[18px] top-0 border border-white"
                    style={{ backgroundColor: p }}
                  />
                  <Line w="42%" h={3} color={p} />
                  <div className="grid grid-cols-4 gap-2">
                    <Line w="100%" h={2} color={s} />
                    <div className="col-span-3 space-y-1">
                      <Line w="90%" h={2} color="#64748b" />
                      <Line w="72%" h={2} color="#cbd5e1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "editorial-centered":
        return (
          <div className="w-full h-full bg-white p-4 flex flex-col gap-3">
            <div className="flex flex-col items-center gap-1.5 pb-2 border-b border-slate-300">
              <Line w="56%" h={6} color={p} />
              <Line w="36%" h={2.5} color={s} />
              <Line w="74%" h={2} color="#cbd5e1" />
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Line w="28%" h={3} color={s} />
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                <Line w="94%" h={2.2} color="#64748b" />
                <Line w="84%" h={2} color="#cbd5e1" />
                <Line w="70%" h={2} color="#cbd5e1" />
              </div>
            ))}
          </div>
        );

      case "duotone-right":
        return (
          <div className="w-full h-full flex flex-col bg-white">
            <div className="h-[22%] flex">
              <div className="flex-1 p-2.5 flex flex-col justify-center gap-1" style={{ backgroundColor: p }}>
                <Line w="70%" h={5.5} color="#ffffff" />
                <Line w="45%" h={2.5} color="rgba(255,255,255,0.75)" />
              </div>
              <div className="w-[34%] flex items-center justify-center" style={{ backgroundColor: s }}>
                <div className="w-8 h-8 rounded bg-white/85" />
              </div>
            </div>
            <div className="flex-1 flex">
              <div className="flex-1 p-3 space-y-2.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2 rounded-xs" style={{ backgroundColor: s }} />
                      <Line w="48%" h={3} color={p} />
                    </div>
                    <Line w="90%" h={2} color="#94a3b8" />
                    <Line w="76%" h={2} color="#cbd5e1" />
                  </div>
                ))}
              </div>
              <div className="w-[34%] p-2.5 space-y-2.5 border-l border-slate-200 bg-slate-50">
                <Line w="60%" h={3} color={s} />
                <Line w="88%" h={2} color="#94a3b8" />
                <Line w="74%" h={2} color="#94a3b8" />
                <Line w="56%" h={3} color={s} className="mt-2" />
                {[80, 65, 90].map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full" style={{ width: `${w}%`, backgroundColor: p }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "ats-clean":
        return (
          <div className="w-full h-full bg-white p-3.5 flex flex-col gap-2.5">
            <div className="flex flex-col items-center gap-1 pb-2 border-b-2" style={{ borderColor: p }}>
              <Line w="58%" h={5.5} color={p} />
              <Line w="36%" h={2.5} color="#475569" />
              <Line w="84%" h={2} color={s} />
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="space-y-1">
                <div className="border-b border-slate-400 pb-0.5">
                  <Line w="38%" h={2.8} color={p} />
                </div>
                <Line w="94%" h={2} color="#475569" />
                <Line w="82%" h={2} color="#94a3b8" />
              </div>
            ))}
          </div>
        );

      case "fresher-bands":
        return (
          <div className="w-full h-full bg-white p-3 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 pb-2 border-b-2" style={{ borderColor: p }}>
              <div className="w-7 h-7 rounded bg-slate-200 border" style={{ borderColor: s }} />
              <div className="flex-1 space-y-1">
                <Line w="62%" h={5} color={p} />
                <Line w="44%" h={2.4} color={s} />
              </div>
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1">
                <div
                  className="h-3 px-1.5 flex items-center"
                  style={{ backgroundColor: `${p}14`, borderLeft: `2.5px solid ${s}` }}
                >
                  <Line w="42%" h={2.4} color={p} />
                </div>
                <div className="px-1 space-y-1">
                  {i === 1 ? (
                    <div className="flex gap-1">
                      <span className="h-2.5 w-8 rounded-xs" style={{ backgroundColor: `${s}33` }} />
                      <span className="h-2.5 w-10 rounded-xs" style={{ backgroundColor: `${s}33` }} />
                      <span className="h-2.5 w-7 rounded-xs" style={{ backgroundColor: `${s}33` }} />
                    </div>
                  ) : (
                    <>
                      <Line w="92%" h={2} color="#64748b" />
                      <Line w="74%" h={2} color="#cbd5e1" />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        );

      case "exec-bar":
      default:
        return (
          <div className="w-full h-full bg-white flex flex-col">
            <div className="h-2 flex">
              <div className="flex-1" style={{ backgroundColor: p }} />
              <div className="w-9" style={{ backgroundColor: s }} />
            </div>
            <div className="p-3.5 space-y-2.5 flex-1">
              <div className="flex justify-between items-start pb-2 border-b border-slate-200">
                <div className="space-y-1 flex-1">
                  <Line w="66%" h={6} color={p} />
                  <Line w="44%" h={2.5} color={s} />
                </div>
                <div className="w-12 space-y-1">
                  <Line w="100%" h={2} color="#94a3b8" />
                  <Line w="80%" h={2} color="#94a3b8" />
                </div>
              </div>
              <div className="p-2 border-l-2 bg-slate-50 space-y-1" style={{ borderColor: s }}>
                <Line w="95%" h={2} color="#64748b" />
                <Line w="80%" h={2} color="#94a3b8" />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <Line key={i} w="85%" h={2.2} color={p} />
                ))}
              </div>
              <div className="space-y-1 pt-0.5">
                <div className="border-b pb-0.5" style={{ borderColor: p }}>
                  <Line w="45%" h={2.6} color={p} />
                </div>
                <Line w="92%" h={2} color="#64748b" />
                <Line w="78%" h={2} color="#cbd5e1" />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`aspect-[210/297] w-full rounded border border-slate-200 dark:border-slate-700 overflow-hidden bg-white shadow-xs select-none ${className}`}
      aria-hidden="true"
    >
      {renderLayout()}
    </div>
  );
}
