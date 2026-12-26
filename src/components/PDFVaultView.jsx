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
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-8 space-y-6">
      {/* Classic Vault Banner */}
      <div className="bg-[#132238] rounded-2xl p-6 sm:p-8 text-[#FAF9F6] shadow-md border border-[#264B7F]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-[#B5943C]/40 text-[#F5EEDB] text-xs font-medium">
            <FileCheck2 className="w-3.5 h-3.5 text-[#B5943C]" />
            <span>Permanent PDF Archive</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Stored Resume PDF Vault
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl font-light">
            Every resume PDF you generate is archived under your account. Inspect or re-download any past version anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center min-w-[100px]">
            <div className="font-editorial text-2xl font-bold text-white">{pdfsList.length}</div>
            <div className="text-[11px] text-stone-300">Archived PDFs</div>
          </div>

          <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center min-w-[110px]">
            <div className="font-editorial text-2xl font-bold text-[#F5EEDB]">{formatBytes(totalSize)}</div>
            <div className="text-[11px] text-stone-300">Archive Size</div>
          </div>

          <button
            type="button"
            onClick={onBackToStudio}
            className="px-5 py-3.5 rounded-xl bg-[#B5943C] hover:bg-[#9A7B2C] text-[#0D1829] font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Studio</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between gap-4 bg-white p-3 rounded-xl border border-stone-200 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stored PDFs by resume title or filename..."
            className="w-full pl-10 pr-4 py-1.5 text-sm outline-hidden bg-transparent"
          />
        </div>
        <span className="text-xs font-medium text-stone-500 pr-2">
          {filtered.length} of {pdfsList.length}
        </span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-12 text-center">
          <FileCheck2 className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="font-editorial font-bold text-stone-800 text-lg">
            {pdfsList.length === 0 ? "Your PDF Vault is Empty" : "No Matching PDFs"}
          </h3>
          <p className="text-xs text-stone-500 mt-1 max-w-md mx-auto">
            Return to Studio and click <b>"Download PDF"</b> — your exported PDF will download to your device and appear in this archive automatically.
          </p>
          <button
            type="button"
            onClick={onBackToStudio}
            className="mt-4 px-4 py-2 bg-[#1B365D] hover:bg-[#132238] text-white rounded-xl text-xs font-semibold"
          >
            Go to Resume Studio
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((pdf) => {
            const tmpl = RESUME_TEMPLATES.find((t) => t.id === pdf.templateId);
            const busy = loadingId === pdf.id;

            return (
              <div
                key={pdf.id}
                className="bg-white rounded-xl p-5 border border-stone-200 hover:border-[#1B365D]/40 shadow-2xs hover:shadow-sm transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-lg bg-[#FAF9F6] border border-stone-300 flex items-center justify-center text-[#1B365D] font-editorial font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-editorial font-bold text-sm text-stone-900 truncate" title={pdf.title}>
                        {pdf.title}
                      </h3>
                      <p className="text-xs text-stone-500 font-mono truncate mt-0.5" title={pdf.fileName}>
                        {pdf.fileName}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 grid grid-cols-2 gap-2 text-[11px] text-stone-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <LayoutTemplate className="w-3.5 h-3.5 text-[#1B365D] shrink-0" />
                      <span className="truncate">{tmpl?.name || pdf.templateId}</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <HardDrive className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="font-semibold text-stone-700">{formatBytes(pdf.fileSize)}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 text-stone-400">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{new Date(pdf.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-stone-100">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleViewPdf(pdf)}
                    className="flex-1 py-2 px-3 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>View</span>
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleDownloadPdf(pdf)}
                    className="flex-1 py-2 px-3 rounded-lg bg-[#1B365D] hover:bg-[#132238] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete "${pdf.fileName}" from your PDF Vault?`)) {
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
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewPdf(null)}
        >
          <div
            className="w-full max-w-5xl h-[88vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-stone-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#132238] text-white px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3 truncate">
                <span className="px-2 py-0.5 rounded bg-[#B5943C] text-[#0D1829] text-[10px] font-bold">PDF</span>
                <span className="font-editorial font-bold text-sm truncate">{previewPdf.fileName}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewPdf.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(previewPdf)}
                  className="px-3 py-1.5 rounded-lg bg-[#B5943C] hover:bg-[#9A7B2C] text-[#0D1829] text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewPdf(null)}
                  className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src={previewPdf.viewUrl}
              title={previewPdf.fileName}
              className="flex-1 w-full border-0 bg-stone-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
