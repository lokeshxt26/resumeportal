import html2pdf from "html2pdf.js";

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const A4_WIDTH_PX = 794;
const A4_PAGE_HEIGHT_PX = 1122.52; // 297mm * (794 / 210)

/**
 * Extracts clickable link rectangles (in mm relative to A4 pages) from an unscaled 794px element.
 * Supports http://, https://, mailto:, and tel: hrefs so PDF annotations stay genuinely clickable.
 */
function extractLinkAnnotations(rootEl) {
  const rootRect = rootEl.getBoundingClientRect();
  const pxToMmX = A4_WIDTH_MM / (rootRect.width || A4_WIDTH_PX);
  const pxToMmY = A4_HEIGHT_MM / A4_PAGE_HEIGHT_PX;
  const annotations = [];

  rootEl.querySelectorAll("a[href]").forEach((anchor) => {
    const href = (anchor.getAttribute("href") || "").trim();
    if (!href) return;
    if (!/^(https?:\/\/|mailto:|tel:)/i.test(href)) return;

    const rects = anchor.getClientRects();
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (r.width < 2 || r.height < 2) continue;

      const leftPx = r.left - rootRect.left;
      const topPx = r.top - rootRect.top;
      const widthPx = r.width;
      const heightPx = r.height;

      const pageIndex = Math.floor(topPx / A4_PAGE_HEIGHT_PX);
      const yOnPagePx = topPx - pageIndex * A4_PAGE_HEIGHT_PX;

      annotations.push({
        page: pageIndex + 1,
        x: Math.max(0, leftPx * pxToMmX),
        y: Math.max(0, yOnPagePx * pxToMmY),
        w: Math.min(A4_WIDTH_MM, widthPx * pxToMmX),
        h: Math.min(A4_HEIGHT_MM, heightPx * pxToMmY),
        url: href
      });
    }
  });

  return annotations;
}

/**
 * Generates a high-quality A4 PDF from the resume sheet element, preserves clickable
 * hyperlinks as native PDF URI annotations, avoids spurious trailing blank pages,
 * and triggers a direct download.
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
  wrapper.style.width = `${A4_WIDTH_PX}px`;
  wrapper.style.background = "#ffffff";
  wrapper.style.zIndex = "-1";
  wrapper.style.pointerEvents = "none";

  const clone = sourceElement.cloneNode(true);
  clone.style.transform = "none";
  clone.style.width = `${A4_WIDTH_PX}px`;
  clone.style.maxWidth = `${A4_WIDTH_PX}px`;
  clone.style.minHeight = pageCount === 2 ? "2240px" : "1118px";
  clone.style.margin = "0";
  clone.style.boxShadow = "none";
  clone.style.border = "none";

  // Remove preview-only guides (page-break line, badges, etc.)
  clone.querySelectorAll("[data-preview-only='true']").forEach((el) => el.remove());

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  // Allow layout to settle so getBoundingClientRect() returns accurate unscaled coordinates
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  const linkAnnotations = extractLinkAnnotations(clone);
  const measuredHeight = clone.scrollHeight;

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
      scrollX: 0,
      windowWidth: A4_WIDTH_PX,
      backgroundColor: "#ffffff"
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
      compress: true
    },
    pagebreak: {
      mode: ["css", "legacy"],
      avoid: [".break-inside-avoid", "section", "tr", "li"]
    }
  };

  try {
    const worker = html2pdf().set(opt).from(clone).toPdf();
    const pdf = await worker.get("pdf");
    const totalPages = pdf.internal.getNumberOfPages();

    // Trim accidental blank trailing pages when content sits within page bounds
    if (pageCount === 1 && totalPages > 1 && measuredHeight <= 1145) {
      for (let i = totalPages; i > 1; i--) {
        pdf.deletePage(i);
      }
    } else if (pageCount === 2 && totalPages > 2 && measuredHeight <= 2275) {
      for (let i = totalPages; i > 2; i--) {
        pdf.deletePage(i);
      }
    }

    const finalPages = pdf.internal.getNumberOfPages();

    // Overlay real clickable PDF link annotations on top of rendered pages
    let appliedLinks = 0;
    for (const ann of linkAnnotations) {
      if (ann.page >= 1 && ann.page <= finalPages) {
        pdf.setPage(ann.page);
        pdf.link(ann.x, ann.y, ann.w, ann.h, { url: ann.url });
        appliedLinks++;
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
    setTimeout(() => URL.revokeObjectURL(blobUrl), 6000);

    return {
      fileName: safeFileName,
      fileSize: pdfBlob.size,
      pages: finalPages,
      linkCount: appliedLinks
    };
  } finally {
    wrapper.remove();
  }
}
