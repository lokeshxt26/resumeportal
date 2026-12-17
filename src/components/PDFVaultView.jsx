import React, { useState } from "react";
import {
  FileCheck2, Download, Trash2, Eye, Search, Calendar,
  HardDrive, LayoutTemplate, ExternalLink, X, ArrowLeft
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

  const filtered = pdfsList.filter((pdf) => {
    const q = search.toLowerCase();
    return (
      pdf.title.toLowerCase().includes(q) ||
      pdf.fileName.toLowerCase().includes(q)
    );
  });

  const totalSize = pdfsList.reduce((acc, p) => acc + (p.fileSize || 0), 0);

  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-violet-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Permanent PDF Archive in Database</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            My Stored Resume PDFs Vault
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Every time you generate & download a resume PDF, a copy is safely stored inside your account database. Preview or re-download any version anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-center min-w-[100px]">
            <div className="text-2xl font-black text-white">{pdfsList.length}</div>
            <div className="text-[11px] text-slate-300">Stored PDFs</div>
          </div>

          <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-center min-w-[110px]">
            <div className="text-2xl font-black text-emerald-300">{formatBytes(totalSize)}</div>
            <div className="text-[11px] text-slate-300">Total Archive</div>
          </div>

          <button
            type="button"
            onClick={onBackToStudio}
            className="px-5 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-lg flex items-center gap-2 transition active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Resume Studio</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stored PDFs by resume title or filename..."
            className="w-full pl-10 pr-4 py-1.5 text-sm outline-hidden bg-transparent"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500 pr-2">
          Showing {filtered.length} of {pdfsList.length}
        </span>
      </div>

      {/* PDFs Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-dashed border-slate-300 p-12 text-center">
          <FileCheck2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 text-base">
            {pdfsList.length === 0 ? "No PDFs stored in your vault yet" : "No matching PDFs found"}
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Go to Resume Studio and click <b>"Download PDF"</b> — your PDF will automatically download to your device AND appear here!
          </p>
          <button
            type="button"
            onClick={onBackToStudio}
            className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs"
          >
            Go to Resume Studio
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((pdf) => {
            const tmpl = RESUME_TEMPLATES.find((t) => t.id === pdf.templateId);
            const viewUrl = api.getPdfFileUrl(pdf.id, false);
            const downloadUrl = api.getPdfFileUrl(pdf.id, true);

            return (
              <div
                key={pdf.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-indigo-300 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 font-black text-xs shrink-0">
                      PDF
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-extrabold text-sm text-slate-900 truncate" title={pdf.title}>
                        {pdf.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono truncate mt-0.5" title={pdf.fileName}>
                        {pdf.fileName}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <LayoutTemplate className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      <span className="truncate">{tmpl?.name || pdf.templateId}</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <HardDrive className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-700">{formatBytes(pdf.fileSize)}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 text-slate-400">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Generated {new Date(pdf.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setPreviewPdf({ ...pdf, viewUrl })}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>

                  <a
                    href={downloadUrl}
                    download={pdf.fileName}
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete "${pdf.fileName}" from your PDF Vault?`)) {
                        onDeletePdf(pdf.id);
                      }
                    }}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition"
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
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewPdf(null)}
        >
          <div
            className="w-full max-w-5xl h-[88vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3 truncate">
                <span className="px-2 py-0.5 rounded bg-red-500 text-white text-[10px] font-black">PDF</span>
                <span className="font-bold text-sm truncate">{previewPdf.fileName}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewPdf.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Tab</span>
                </a>
                <a
                  href={api.getPdfFileUrl(previewPdf.id, true)}
                  download={previewPdf.fileName}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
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
              className="flex-1 w-full border-0 bg-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
