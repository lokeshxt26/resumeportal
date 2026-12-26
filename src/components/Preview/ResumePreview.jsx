import React, { useRef, useState, useLayoutEffect } from "react";
import {
  ZoomIn, ZoomOut, RotateCcw, Download, Printer,
  Eye, Loader2
} from "lucide-react";
import { RESUME_TEMPLATES } from "../templates";

const A4_WIDTH_PX = 794; // 210mm at 96dpi
const A4_HEIGHT_PX = 1123; // 297mm at 96dpi

export default function ResumePreview({
  resumeData,
  selectedTemplateId,
  themeColor,
  fontFamily,
  fontSize,
  onPrint,
  onDirectDownload,
  isGeneratingPDF
}) {
  const [zoom, setZoom] = useState(100);
  const [fitScale, setFitScale] = useState(1);
  const [sheetHeight, setSheetHeight] = useState(A4_HEIGHT_PX);
  const containerRef = useRef(null);
  const sheetRef = useRef(null);

  const selectedTemplate = RESUME_TEMPLATES.find((t) => t.id === selectedTemplateId) || RESUME_TEMPLATES[0];
  const TemplateComponent = selectedTemplate.component;

  // Responsive auto-fit scaling before first paint for mobile, tablet, and split panes
  useLayoutEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const availableWidth = containerRef.current.clientWidth - 24;
      if (availableWidth > 0 && availableWidth < A4_WIDTH_PX) {
        setFitScale(availableWidth / A4_WIDTH_PX);
      } else {
        setFitScale(1);
      }
      if (sheetRef.current) {
        setSheetHeight(Math.max(sheetRef.current.scrollHeight, A4_HEIGHT_PX));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (containerRef.current) ro.observe(containerRef.current);
    if (sheetRef.current) ro.observe(sheetRef.current);
    window.addEventListener("resize", updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [resumeData, selectedTemplateId, fontSize]);

  const effectiveScale = fitScale * (zoom / 100);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 140));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 60));
  const handleZoomReset = () => setZoom(100);

  return (
    <div className="flex flex-col h-full bg-slate-200/70 rounded-xl border border-slate-200 overflow-hidden">
      {/* Preview Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 truncate">
            {selectedTemplate.name}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded transition"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-xs font-mono text-slate-700 select-none min-w-[40px] text-center">
              {Math.round(effectiveScale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded transition"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-white rounded transition border-l border-slate-200"
              title="Reset zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint || (() => window.print())}
            className="hidden sm:flex p-1.5 text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 transition"
            title="Print"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            disabled={isGeneratingPDF}
            onClick={onDirectDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition disabled:opacity-60"
          >
            {isGeneratingPDF ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Preview Canvas */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-6 flex justify-center items-start"
      >
        <div
          style={{
            width: `${A4_WIDTH_PX * effectiveScale}px`,
            height: `${sheetHeight * effectiveScale}px`,
            position: "relative"
          }}
        >
          <div
            ref={sheetRef}
            id="resume-printable-area"
            className="resume-sheet bg-white shadow-md rounded-xs overflow-hidden print:shadow-none print:m-0"
            style={{
              width: `${A4_WIDTH_PX}px`,
              minHeight: `${A4_HEIGHT_PX}px`,
              transform: `scale(${effectiveScale})`,
              transformOrigin: "top left",
              boxSizing: "border-box"
            }}
          >
            <TemplateComponent
              data={resumeData}
              themeColor={themeColor}
              fontFamily={fontFamily}
              fontSize={fontSize}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
