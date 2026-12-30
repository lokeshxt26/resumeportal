import React, { useRef, useState, useLayoutEffect } from "react";
import {
  ZoomIn, ZoomOut, RotateCcw, Download, Printer,
  Eye, Loader2, AlertTriangle, CheckCircle2
} from "lucide-react";
import { resolveResumeTemplate } from "../templates";

export const A4_WIDTH_PX = 794; // 210mm at 96dpi
export const A4_PAGE_HEIGHT_PX = 1123; // 297mm at 96dpi

export default function ResumePreview({
  resumeData,
  selectedTemplateId,
  themeColor,
  fontFamily,
  fontSize,
  pageCount = 1,
  onSwitchToTwoPage,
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
        const availableWidth = containerRef.current.clientWidth - 24;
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
  }, [resumeData, selectedTemplateId, fontSize, fontFamily, themeColor, pageCount]);

  const effectiveScale = fitScale * (zoom / 100);
  const displayHeight = Math.max(measuredHeight, maxAllowedHeight);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 140));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 60));
  const handleZoomReset = () => setZoom(100);

  return (
    <div className="flex flex-col h-full bg-slate-200/70 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Preview Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
            {selectedTemplate.name}
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {pageCount === 1 ? "1-Page A4" : "2-Page A4"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 rounded transition"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-xs font-mono text-slate-700 dark:text-slate-200 select-none min-w-[40px] text-center">
              {Math.round(effectiveScale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 rounded transition"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold shadow-2xs transition"
          >
            {isGeneratingPDF ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>{isGeneratingPDF ? "Exporting..." : "Download PDF"}</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white text-xs font-semibold shadow-2xs transition"
            title="Native print for 100% selectable vector text"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / Vector PDF</span>
          </button>
        </div>
      </div>

      {/* Space / Overflow Indicator Banner */}
      <div
        className={`no-print px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b ${
          isOverflowing
            ? "bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
            : "bg-emerald-50/70 dark:bg-emerald-950/30 border-slate-200 dark:border-slate-800 text-emerald-800 dark:text-emerald-300"
        }`}
      >
        {isOverflowing ? (
          <>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>
                Content height ({measuredHeight}px) exceeds the {pageCount}-page A4 limit ({maxAllowedHeight}px). Your entered data is safe — try trimming extra bullets, lowering font size, or switching to 2-Page A4.
              </span>
            </div>
            {pageCount === 1 && onSwitchToTwoPage && (
              <button
                type="button"
                onClick={onSwitchToTwoPage}
                className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-md text-xs font-semibold shrink-0 transition"
              >
                Switch to Two-Page A4
              </button>
            )}
          </>
        ) : (
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Fits cleanly inside {pageCount} A4 {pageCount === 1 ? "page" : "pages"} ({Math.round((measuredHeight / maxAllowedHeight) * 100)}% space used).
            </span>
          </div>
        )}
      </div>

      {/* Scrollable A4 Viewport */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-3 sm:p-5 flex justify-center items-start lg:max-h-[calc(100vh-225px)]"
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
            className="bg-white shadow-lg border border-slate-300/70 origin-top-left relative"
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
                fontFamily={fontFamily}
                fontSize={fontSize}
                pageCount={pageCount}
              />
            </div>

            {/* Visual Page 2 Boundary Guide in 2-page mode (excluded from exported PDF) */}
            {pageCount === 2 && (
              <div
                data-preview-only="true"
                style={{ top: `${A4_PAGE_HEIGHT_PX}px` }}
                className="no-print absolute left-0 right-0 border-t-2 border-dashed border-blue-400/70 pointer-events-none flex justify-end px-3"
              >
                <span className="-mt-2.5 bg-blue-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-xs">
                  Page 2 Starts Here (A4)
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
