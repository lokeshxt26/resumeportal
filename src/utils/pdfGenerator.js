import html2pdf from "html2pdf.js";

/**
 * Converts a Blob into a Base64 string (without data URL prefix).
 */
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result || "";
      const base64 = typeof result === "string" && result.includes(",")
        ? result.split(",")[1]
        : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Generates an A4 PDF from the resume sheet element, downloads it directly to the user's device,
 * and returns { fileName, pdfBase64, fileSize } for saving to the backend database.
 * Uses an unscaled clone in html2canvas so mobile responsive CSS transforms do not shrink the PDF.
 */
export async function downloadDirectPDF(elementId, fileName = "Resume.pdf") {
  const sourceElement = document.getElementById(elementId);
  if (!sourceElement) {
    throw new Error(`Element with id #${elementId} not found.`);
  }

  const safeFileName = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;

  // Clone into a temporary offscreen container with exact A4 width (794px) and no CSS transform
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
  clone.style.minHeight = "1123px";
  clone.style.margin = "0";
  clone.style.boxShadow = "none";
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
    pagebreak: { mode: ["avoid-all", "css", "legacy"] }
  };

  try {
    const pdfBlob = await html2pdf().set(opt).from(clone).outputPdf("blob");

    const blobUrl = URL.createObjectURL(pdfBlob);
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = safeFileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);

    const pdfBase64 = await blobToBase64(pdfBlob);

    return {
      fileName: safeFileName,
      pdfBase64,
      fileSize: pdfBlob.size
    };
  } finally {
    wrapper.remove();
  }
}
