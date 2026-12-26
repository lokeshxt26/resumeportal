import React, { useRef, useState } from "react";
import {
  ZoomIn, ZoomOut, RotateCcw, Download, Printer,
  Sparkles, Eye, Loader2
} from "lucide-react";
import { RESUME_TEMPLATES } from "../templates";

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
  const previewRef = useRef(null);

  const selectedTemplate = RESUME_TEMPLATES.find((t) => t.id === selectedTemplateId) || RESUME_TEMPLATES[0];
  const TemplateComponent = selectedTemplate.component;

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 50));
  const handleZoomReset = () => setZoom(100);

  return (
    <div className="flex flex-col h-full bg-[#EAE6DF] rounded-2xl border border-stone-300/80 overflow-hidden shadow-inner">
      {/* Classic Preview Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#FAF9F6] border-b border-stone-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-[#1B365D]" />
            Document Preview
          </span>
          <span className="text-[11px] px-2.5 py-0.5 rounded bg-white text-[#1B365D] font-semibold border border-stone-200">
            {selectedTemplate.name}
          </span>
          {selectedTemplate.badge && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#F5EEDB] text-[#9A7B2C] border border-[#B5943C]/30 font-semibold hidden sm:inline">
              {selectedTemplate.badge}
            </span>
          )}
        </div>

        {/* Zoom & Export Controls */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-white rounded-lg p-0.5 border border-stone-200">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded transition"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-mono font-medium text-stone-700 select-none min-w-[42px] text-center">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded transition"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded transition border-l border-stone-200"
              title="Reset zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint || (() => window.print())}
            className="p-1.5 text-stone-600 hover:text-stone-900 bg-white hover:bg-stone-100 rounded-lg border border-stone-200 transition"
            title="Print Vector PDF"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            disabled={isGeneratingPDF}
            onClick={onDirectDownload}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1B365D] hover:bg-[#132238] text-white rounded-lg text-xs font-semibold shadow-xs transition active:scale-95 disabled:opacity-60"
            title="Download .PDF directly to your device & archive in PDF Vault"
          >
            {isGeneratingPDF ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Archiving PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download & Archive PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Subtle Editorial Tip */}
      <div className="no-print bg-white/80 border-b border-stone-200 px-4 py-1.5 flex items-center justify-between text-[11px] text-stone-700">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-[#9A7B2C] shrink-0" />
          <span>Exported PDFs download directly to your device and are archived in your account's <b>PDF Vault</b>.</span>
        </span>
        <span className="font-mono text-stone-500 hidden md:inline">A4 Folio (210 × 297 mm)</span>
      </div>

      {/* Drafting Canvas */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start">
        <div
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: "top center",
            transition: "transform 0.15s ease-out"
          }}
          className="transition-transform duration-100"
        >
          <div
            ref={previewRef}
            id="resume-printable-area"
            className="resume-sheet bg-white shadow-[0_16px_45px_-12px_rgba(19,34,56,0.2)] rounded-xs mx-auto overflow-hidden print:shadow-none print:m-0"
            style={{
              width: "210mm",
              minHeight: "297mm",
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
