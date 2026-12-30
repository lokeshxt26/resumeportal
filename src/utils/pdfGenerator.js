import html2pdf from "html2pdf.js";

/**
 * Generates an A4 PDF from the resume sheet element and triggers a direct download.
 * Uses an unscaled 794px offscreen clone so mobile CSS scaling does not shrink output,
 * and avoids spurious trailing blank pages by calibrating clone bounds and inspecting generated pages.
 */
export async function downloadDirectPDF(elementId, fileName = "Resume.pdf", pageCount = 1) {
  const sourceElement = document.getElementById(elementId);
  if (!sourceElement) {
    throw new Error(`Element with id #${elementId} not found.`);
  }

  const safeFileName = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;

  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-99999px";
  wrapper.style.top = "0";
  wrapper.style.width = "794px";
  wrapper.style.background = "#ffffff";
  wrapper.style.zIndex = "-1";

  const clone = sourceElement.cloneNode(true);
  clone.style.transform = "none";
  clone.style.width = "794px";
  // Keep 3px safety margin below exact A4 multiples (1123px / 2246px) to avoid empty overflow pages
  clone.style.minHeight = pageCount === 2 ? "2240px" : "1118px";
  clone.style.margin = "0";
  clone.style.boxShadow = "none";

  // Remove preview-only visual guides (e.g., page-break dashed indicator) before rendering
  clone.querySelectorAll("[data-preview-only='true']").forEach((el) => el.remove());

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  const opt = {
    margin: [0, 0, 0, 0],
    filename: safeFileName,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      logging: false,
      scrollY: 0,
      windowWidth: 794
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait"
    },
    pagebreak: { mode: ["css", "legacy"] }
  };

  try {
    const worker = html2pdf().set(opt).from(clone).toPdf();
    const pdf = await worker.get("pdf");
    const totalPages = pdf.internal.getNumberOfPages();
    const measuredHeight = clone.scrollHeight;

    // Trim extra accidental blank trailing page if single page mode is barely over or equal
    if (pageCount === 1 && totalPages > 1 && measuredHeight <= 1140) {
      for (let i = totalPages; i > 1; i--) {
        pdf.deletePage(i);
      }
    } else if (pageCount === 2 && totalPages > 2 && measuredHeight <= 2270) {
      for (let i = totalPages; i > 2; i--) {
        pdf.deletePage(i);
      }
    }

    const pdfBlob = pdf.output("blob");
    const blobUrl = URL.createObjectURL(pdfBlob);
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = safeFileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);

    return {
      fileName: safeFileName,
      fileSize: pdfBlob.size,
      pages: pdf.internal.getNumberOfPages()
    };
  } finally {
    wrapper.remove();
  }
}
