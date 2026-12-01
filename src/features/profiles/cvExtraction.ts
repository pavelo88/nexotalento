export interface PdfExtractionResult {
  text: string;
  photoDataUrl?: string;
}

interface ExtractedImage {
  dataUrl?: string;
  width?: number;
  height?: number;
}

function imageScore(image: ExtractedImage): number {
  const width = image.width || 0;
  const height = image.height || 0;
  if (!image.dataUrl || !width || !height) return -1;
  const area = width * height;
  const ratio = Math.min(width, height) / Math.max(width, height);
  return area * (0.7 + ratio * 0.3);
}

export async function extractPdfData(buffer: Uint8Array): Promise<PdfExtractionResult> {
  const { PDFParse } = await import('pdf-parse');
  const parser = new PDFParse({ data: buffer, isEvalSupported: false });
  try {
    const textResult = await parser.getText();
    let photoDataUrl: string | undefined;
    try {
      const imageResult = await parser.getImage({ imageThreshold: 80, imageDataUrl: true });
      const images = (imageResult.pages || []).flatMap((page) => (page.images || []) as ExtractedImage[]);
      photoDataUrl = images.sort((a, b) => imageScore(b) - imageScore(a))[0]?.dataUrl;
    } catch {
      // Some PDFs allow text extraction but block embedded-image extraction.
    }
    return { text: textResult.text, ...(photoDataUrl ? { photoDataUrl } : {}) };
  } finally {
    await parser.destroy();
  }
}
