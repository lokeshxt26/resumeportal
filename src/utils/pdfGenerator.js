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
 * Generates a PDF from DOM element, downloads it directly to the user's device,
 * AND returns { fileName, pdfBase64, fileSize } so it can be persisted to the SQLite database!
 *
 * @param {string} elementId - ID of DOM element to render as PDF
 * @param {string} fileName - Target output file name (e.g., "Karthik_Verma_Resume.pdf")
 * @returns {Promise<{ fileName: string, pdfBase64: string, fileSize: number }>}
 */
export async function downloadDirectPDF(elementId, fileName = "Resume.pdf") {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id #${elementId} not found.`);
  }

  const safeFileName = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;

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

  // Generate PDF Blob so we can both download immediately and upload to DB
  const pdfBlob = await html2pdf().set(opt).from(element).outputPdf("blob");

  // Trigger direct browser download to device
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
}
