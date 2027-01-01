import React, { useRef, useState, useLayoutEffect } from "react";
import {
  ZoomIn, ZoomOut, RotateCcw, Download, Printer,
  Loader2, AlertTriangle, CheckCircle2, LayoutGrid
} from "lucide-react";
import { resolveResumeTemplate } from "../templates";

export const A4_WIDTH_PX = 794; // 210mm at 96dpi
export const A4_PAGE_HEIGHT_PX = 1123; // 297mm at 96dpi

export default function ResumePreview({
  resumeData,
  selectedTemplateId,
  themeColor,
  secondaryColor,
  fontFamily,
  fontSize,
  pageCount = 1,
  showPhoto = true,
  sectionOrder,
  onSwitchToTwoPage,
  onOpenTemplates,
  onPrint,
  onDirectDownload,
  isGeneratingPDF
}) {
  const [zoom, setZoom] = useState(100);
  const [fitScale, setFitScale] = useState(1);
  const [measuredHeight, setMeasuredHeight] = useState(A4_PAGE_HEIGHT_PX);
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  const selectedTemplate = resolveResumeTemplate(selectedTemplateId);
  const TemplateComponent = selectedTemplate.component;
  const maxAllowedHeight = A4_PAGE_HEIGHT_PX * pageCount;
  const isOverflowing = measuredHeight > maxAllowedHeight + 8;

  useLayoutEffect(() => {
    const updateMetrics = () => {
      if (containerRef.current) {
        const availableWidth = containerRef.current.clientWidth - 28;
        if (availableWidth > 0 && availableWidth < A4_WIDTH_PX) {
          setFitScale(availableWidth / A4_WIDTH_PX);
        } else {
          setFitScale(1);
        }
      }
      if (contentRef.current) {
        setMeasuredHeight(contentRef.current.scrollHeight);
      }
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    if (containerRef.current) ro.observe(containerRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    window.addEventListener("resize", updateMetrics);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [resumeData, selectedTemplateId, fontSize, fontFamily, themeColor, secondaryColor, pageCount, showPhoto, sectionOrder]);

  const effectiveScale = fitScale * (zoom / 100);
  const displayHeight = Math.max(measuredHeight, maxAllowedHeight);

  return (
    <div className="flex flex-col h-full bg-[#e9ecef] dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Preview Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
            {selectedTemplate.name}
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
            {pageCount === 1 ? "1-Page A4" : "2-Page A4"}
          </span>
          {onOpenTemplates && (
            <button
              type="button"
              onClick={onOpenTemplates}
              className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition shrink-0"
            >
              <LayoutGrid className="w-3 h-3" />
              <span>Change</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-md p-0.5 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setZoom((prev) => Math.max(prev - 10, 60))}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 rounded transition"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[11px] font-mono text-slate-700 dark:text-slate-200 select-none min-w-[38px] text-center">
              {Math.round(effectiveScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((prev) => Math.min(prev + 10, 140))}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 rounded transition"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(100)}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 rounded transition border-l border-slate-200 dark:border-slate-700"
              title="Reset zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onDirectDownload}
            disabled={isGeneratingPDF}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold transition"
          >
            {isGeneratingPDF ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>{isGeneratingPDF ? "Exporting..." : "Download PDF"}</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold transition"
            title="Print dialog for vector PDF output"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {/* Space / Overflow Indicator */}
      <div
        className={`no-print px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b ${
          isOverflowing
            ? "bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
            : "bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
        }`}
      >
        {isOverflowing ? (
          <>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>
                Content ({measuredHeight}px) exceeds {pageCount}-page A4 height ({maxAllowedHeight}px). No text is removed — lower font size or switch to Two-Page A4.
              </span>
            </div>
            {pageCount === 1 && onSwitchToTwoPage && (
              <button
                type="button"
                onClick={onSwitchToTwoPage}
                className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-xs font-semibold shrink-0 transition"
              >
                Switch to Two-Page A4
              </button>
            )}
          </>
        ) : (
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Fits within {pageCount} A4 {pageCount === 1 ? "page" : "pages"} ({Math.round((measuredHeight / maxAllowedHeight) * 100)}% used). Hyperlinks remain clickable inside preview & PDF.
            </span>
          </div>
        )}
      </div>

      {/* Scrollable A4 Sheet Viewport */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-3 sm:p-5 flex justify-center items-start lg:max-h-[calc(100vh-210px)]"
      >
        <div
          style={{
            width: `${A4_WIDTH_PX * effectiveScale}px`,
            height: `${displayHeight * effectiveScale}px`,
            transition: "width 120ms ease"
          }}
          className="relative shrink-0"
        >
          <div
            id="resume-print-sheet"
            className="bg-white shadow-md border border-slate-300/80 origin-top-left relative"
            style={{
              width: `${A4_WIDTH_PX}px`,
              minHeight: `${maxAllowedHeight}px`,
              transform: `scale(${effectiveScale})`,
              transformOrigin: "top left"
            }}
          >
            <div ref={contentRef}>
              <TemplateComponent
                data={resumeData}
                themeColor={themeColor}
                secondaryColor={secondaryColor}
                fontFamily={fontFamily}
                fontSize={fontSize}
                pageCount={pageCount}
                showPhoto={showPhoto}
                sectionOrder={sectionOrder}
              />
            </div>

            {pageCount === 2 && (
              <div
                data-preview-only="true"
                style={{ top: `${A4_PAGE_HEIGHT_PX}px` }}
                className="no-print absolute left-0 right-0 border-t-2 border-dashed border-blue-500/70 pointer-events-none flex justify-end px-3"
              >
                <span className="-mt-2.5 bg-blue-700 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                  Page 2 Start (A4)
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
