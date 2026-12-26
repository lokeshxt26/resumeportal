import React, { useState } from "react";
import {
  FileCheck2, Download, Trash2, Eye, Search, Calendar,
  HardDrive, LayoutTemplate, ExternalLink, X, ArrowLeft, Loader2
} from "lucide-react";
import { api } from "../utils/api";
import { RESUME_TEMPLATES } from "./templates";

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function PDFVaultView({
  pdfsList,
  onDeletePdf,
  onBackToStudio
}) {
  const [search, setSearch] = useState("");
  const [previewPdf, setPreviewPdf] = useState(null);
  const [loadingId, setLoadingId] = useState(null);

  const filtered = pdfsList.filter((pdf) => {
    const q = search.toLowerCase();
    return (
      pdf.title.toLowerCase().includes(q) ||
      pdf.fileName.toLowerCase().includes(q)
    );
  });

  const totalSize = pdfsList.reduce((acc, p) => acc + (p.fileSize || 0), 0);

  const handleViewPdf = async (pdf) => {
    setLoadingId(pdf.id);
    try {
      const url = await api.getPdfFileUrl(pdf.id, false);
      setPreviewPdf({ ...pdf, viewUrl: url });
    } finally {
      setLoadingId(null);
    }
  };

  const handleDownloadPdf = async (pdf) => {
    setLoadingId(pdf.id);
    try {
      const url = await api.getPdfFileUrl(pdf.id, true);
      const a = document.createElement("a");
      a.href = url;
      a.download = pdf.fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header Summary */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
            Saved PDFs
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Every PDF downloaded from the builder is stored here so you can preview or re-download it from any device.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
            <div className="text-lg font-bold text-slate-900">{pdfsList.length}</div>
            <div className="text-[11px] text-slate-500">PDFs</div>
          </div>

          <div className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
            <div className="text-lg font-bold text-blue-600">{formatBytes(totalSize)}</div>
            <div className="text-[11px] text-slate-500">Total Size</div>
          </div>

          <button
            type="button"
            onClick={onBackToStudio}
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Builder</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search PDFs by title or filename..."
            className="w-full pl-9 pr-3 py-1.5 text-base sm:text-sm outline-hidden bg-transparent"
          />
        </div>
        <span className="text-xs font-medium text-slate-500 pr-2 shrink-0">
          {filtered.length} / {pdfsList.length}
        </span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <FileCheck2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="font-semibold text-slate-800 text-sm">
            {pdfsList.length === 0 ? "No PDFs stored yet" : "No matching PDFs"}
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Open the Resume Builder and click <b>Download PDF</b> to save a copy to your device and store it here.
          </p>
          <button
            type="button"
            onClick={onBackToStudio}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
          >
            Open Resume Builder
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((pdf) => {
            const tmpl = RESUME_TEMPLATES.find((t) => t.id === pdf.templateId);
            const busy = loadingId === pdf.id;

            return (
              <div
                key={pdf.id}
                className="bg-white rounded-xl p-5 border border-slate-200 hover:border-slate-300 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-600 font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-slate-900 truncate" title={pdf.title}>
                        {pdf.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono truncate mt-0.5" title={pdf.fileName}>
                        {pdf.fileName}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <LayoutTemplate className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="truncate">{tmpl?.name || pdf.templateId}</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <HardDrive className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-medium text-slate-700">{formatBytes(pdf.fileSize)}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 text-slate-400">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{new Date(pdf.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleViewPdf(pdf)}
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>View</span>
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleDownloadPdf(pdf)}
                    className="flex-1 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete "${pdf.fileName}"?`)) {
                        onDeletePdf(pdf.id);
                      }
                    }}
                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
                    title="Delete stored PDF"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Embedded PDF Viewer Modal */}
      {previewPdf && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-2 sm:p-4"
          onClick={() => setPreviewPdf(null)}
        >
          <div
            className="w-full max-w-5xl h-[90vh] bg-white rounded-xl shadow-xl overflow-hidden flex flex-col border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-2">
              <span className="font-semibold text-sm truncate">{previewPdf.fileName}</span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewPdf.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(previewPdf)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewPdf(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src={previewPdf.viewUrl}
              title={previewPdf.fileName}
              className="flex-1 w-full border-0 bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
