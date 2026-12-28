import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const MARGIN_X_MM = 11;
const MARGIN_TOP_MM = 11;
const MARGIN_BOTTOM_MM = 13;
const CONTENT_WIDTH_MM = A4_WIDTH_MM - MARGIN_X_MM * 2;
const CONTENT_HEIGHT_MM = A4_HEIGHT_MM - MARGIN_TOP_MM - MARGIN_BOTTOM_MM;
const BLOCK_GAP_MM = 3.6;

async function waitForImages(root: HTMLElement): Promise<void> {
  const imgs = Array.from(root.querySelectorAll<HTMLImageElement>('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 4000);
        const done = () => {
          window.clearTimeout(timer);
          resolve();
        };
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    })
  );
}

function addCanvasWithPagination(
  pdf: jsPDF,
  canvas: HTMLCanvasElement,
  cursorY: number
): number {
  const pxPerMm = canvas.width / CONTENT_WIDTH_MM;
  const fullHeightMm = canvas.height / pxPerMm;

  // Fits on remaining page height -> draw directly
  if (cursorY + fullHeightMm <= MARGIN_TOP_MM + CONTENT_HEIGHT_MM) {
    const imgData = canvas.toDataURL('image/jpeg', 0.88);
    pdf.addImage(imgData, 'JPEG', MARGIN_X_MM, cursorY, CONTENT_WIDTH_MM, fullHeightMm, undefined, 'FAST');
    return cursorY + fullHeightMm + BLOCK_GAP_MM;
  }

  // Fits cleanly on a fresh page -> move to new page first (no awkward split!)
  if (fullHeightMm <= CONTENT_HEIGHT_MM) {
    if (cursorY > MARGIN_TOP_MM + 0.5) {
      pdf.addPage();
    }
    const imgData = canvas.toDataURL('image/jpeg', 0.88);
    pdf.addImage(imgData, 'JPEG', MARGIN_X_MM, MARGIN_TOP_MM, CONTENT_WIDTH_MM, fullHeightMm, undefined, 'FAST');
    return MARGIN_TOP_MM + fullHeightMm + BLOCK_GAP_MM;
  }

  // Oversized single block (taller than 1 full A4 page) -> slice cleanly across pages
  if (cursorY > MARGIN_TOP_MM + 0.5) {
    pdf.addPage();
    cursorY = MARGIN_TOP_MM;
  }

  const sliceHeightPx = Math.floor(CONTENT_HEIGHT_MM * pxPerMm);
  let offsetY = 0;

  while (offsetY < canvas.height) {
    const currentSlicePx = Math.min(sliceHeightPx, canvas.height - offsetY);
    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = currentSlicePx;
    const ctx = sliceCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      ctx.drawImage(
        canvas,
        0,
        offsetY,
        canvas.width,
        currentSlicePx,
        0,
        0,
        canvas.width,
        currentSlicePx
      );
    }

    const sliceMm = currentSlicePx / pxPerMm;
    const sliceData = sliceCanvas.toDataURL('image/jpeg', 0.88);
    pdf.addImage(sliceData, 'JPEG', MARGIN_X_MM, MARGIN_TOP_MM, CONTENT_WIDTH_MM, sliceMm, undefined, 'FAST');

    offsetY += currentSlicePx;
    if (offsetY < canvas.height) {
      pdf.addPage();
      cursorY = MARGIN_TOP_MM;
    } else {
      cursorY = MARGIN_TOP_MM + sliceMm + BLOCK_GAP_MM;
    }
  }

  return cursorY;
}

export async function exportContainerToPdf({
  container,
  filename,
  footerText,
  onProgress,
}: {
  container: HTMLElement;
  filename: string;
  footerText: string;
  onProgress?: (current: number, total: number) => void;
}): Promise<void> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }
  await waitForImages(container);
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

  const sections = Array.from(container.querySelectorAll<HTMLElement>('[data-pdf-section]'));
  const allBlocks: { sectionIndex: number; el: HTMLElement }[] = [];

  sections.forEach((sec, sectionIndex) => {
    const blocks = Array.from(sec.querySelectorAll<HTMLElement>('[data-pdf-block]'));
    if (blocks.length > 0) {
      blocks.forEach((el) => allBlocks.push({ sectionIndex, el }));
    } else {
      allBlocks.push({ sectionIndex, el: sec });
    }
  });

  if (allBlocks.length === 0) {
    throw new Error('Không tìm thấy nội dung để xuất PDF.');
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  let currentSection = -1;
  let cursorY = MARGIN_TOP_MM;

  for (let i = 0; i < allBlocks.length; i++) {
    const { sectionIndex, el } = allBlocks[i];
    onProgress?.(i + 1, allBlocks.length);

    if (currentSection !== -1 && sectionIndex !== currentSection) {
      pdf.addPage();
      cursorY = MARGIN_TOP_MM;
    }
    currentSection = sectionIndex;

    const canvas = await html2canvas(el, {
      scale: 1.75,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#FFFFFF',
      logging: false,
      windowWidth: 794,
    });

    cursorY = addCanvasWithPagination(pdf, canvas, cursorY);

    // Yield briefly so the UI progress text stays responsive
    await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
  }

  // Add subtle page numbering footer on every page
  const totalPages = pdf.getNumberOfPages();
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  for (let p = 1; p <= totalPages; p++) {
    pdf.setPage(p);
    pdf.text(footerText, MARGIN_X_MM, A4_HEIGHT_MM - 5.5);
    pdf.text(`${p} / ${totalPages}`, A4_WIDTH_MM - MARGIN_X_MM, A4_HEIGHT_MM - 5.5, {
      align: 'right',
    });
  }

  // Trigger real direct PDF file download
  const blob = pdf.output('blob');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}
