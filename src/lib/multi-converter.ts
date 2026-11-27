// Client-side multi-format conversion engine
// 100% In-Browser Execution without server API calls

import Papa from 'papaparse';
import jsPDF from 'jspdf';
import { convertPdfToMarkdown } from './pdf-to-markdown';
import { parseMarkdownToHtml, exportElementToPdf } from './markdown-to-pdf';

export interface MultiConversionResult {
  content: string;
  filename: string;
  mimeType: string;
  isBinary?: boolean;
  blob?: Blob;
  images?: string[]; // for PDF to images
}

// 1. PDF to Text
export async function convertPdfToTxt(file: File, onProgress?: (msg: string) => void): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

  onProgress?.('Reading PDF binary...');
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer), useSystemFonts: true }).promise;
  const numPages = pdf.numPages;
  const textPages: string[] = [];

  for (let i = 1; i <= numPages; i++) {
    onProgress?.(`Extracting text from page ${i}/${numPages}...`);
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = (content.items as Array<{ str: string }>).map((item) => item.str);
    textPages.push(strings.join(' '));
  }

  return textPages.join('\n\n--- Page Break ---\n\n');
}

// 2. PDF to PNG Images (First page or pages)
export async function convertPdfToImages(
  file: File,
  onProgress?: (current: number, total: number) => void
): Promise<string[]> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer), useSystemFonts: true }).promise;
  const numPages = pdf.numPages;
  const images: string[] = [];

  for (let i = 1; i <= Math.min(numPages, 10); i++) {
    onProgress?.(i, numPages);
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 2.0 }); // 2x high resolution
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    // @ts-expect-error canvas render
    await page.render({ canvasContext: ctx, viewport }).promise;
    images.push(canvas.toDataURL('image/png'));
  }

  return images;
}

// 3. Word (DOCX) to Markdown & HTML
export async function convertDocxToMarkdown(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer });
  const html = result.value;

  // Transform standard HTML elements to clean Markdown
  let md = html
    .replace(/<h1>(.*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2>(.*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3>(.*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<p><strong>(.*?)<\/strong><\/p>/gi, '**$1**\n\n')
    .replace(/<p>(.*?)<\/p>/gi, '$1\n\n')
    .replace(/<strong>(.*?)<\/strong>/gi, '**$1**')
    .replace(/<em>(.*?)<\/em>/gi, '*$1*')
    .replace(/<li>(.*?)<\/li>/gi, '- $1\n')
    .replace(/<ul>/gi, '\n')
    .replace(/<\/ul>/gi, '\n')
    .replace(/<ol>/gi, '\n')
    .replace(/<\/ol>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ''); // strip remaining tags

  // Clean extra blank lines
  md = md.replace(/\n{3,}/g, '\n\n').trim();
  return md;
}

export async function convertDocxToHtml(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer });
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${file.name.replace(/\.[^/.]+$/, '')}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #333; }
    h1, h2, h3 { color: #111; }
  </style>
</head>
<body>
${result.value}
</body>
</html>`;
}

// 4. CSV to Markdown Table
export function convertCsvToMarkdownTable(csvContent: string): string {
  const parsed = Papa.parse<string[]>(csvContent.trim(), { skipEmptyLines: true });
  const rows = parsed.data;
  if (!rows || rows.length === 0) return '';

  const header = rows[0];
  const separator = header.map(() => ':---');

  const lines = [
    `| ${header.join(' | ')} |`,
    `| ${separator.join(' | ')} |`,
  ];

  for (let i = 1; i < rows.length; i++) {
    lines.push(`| ${rows[i].join(' | ')} |`);
  }

  return lines.join('\n');
}

// 5. CSV to JSON
export function convertCsvToJson(csvContent: string): string {
  const parsed = Papa.parse(csvContent, { header: true, skipEmptyLines: true, dynamicTyping: true });
  return JSON.stringify(parsed.data, null, 2);
}

// 6. JSON to CSV
export function convertJsonToCsv(jsonContent: string): string {
  try {
    const data = JSON.parse(jsonContent);
    return Papa.unparse(data);
  } catch (err) {
    throw new Error('Invalid JSON format. Please ensure input is a valid JSON array or object.');
  }
}

// 7. Images to Single PDF
export async function convertImagesToPdf(files: File[]): Promise<Blob> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = 210;
  const pageHeight = 297;

  for (let i = 0; i < files.length; i++) {
    if (i > 0) pdf.addPage();
    const file = files[i];
    const dataUrl = await readFileAsDataUrl(file);

    // Calculate dimensions
    const img = await loadImage(dataUrl);
    const imgRatio = img.width / img.height;
    const pageRatio = pageWidth / pageHeight;

    let renderW = pageWidth - 20; // 10mm margin
    let renderH = renderW / imgRatio;

    if (renderH > pageHeight - 20) {
      renderH = pageHeight - 20;
      renderW = renderH * imgRatio;
    }

    const posX = (pageWidth - renderW) / 2;
    const posY = (pageHeight - renderH) / 2;

    pdf.addImage(dataUrl, 'JPEG', posX, posY, renderW, renderH);
  }

  return pdf.output('blob');
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// 8. Single Image format conversion (WebP, PNG, JPG)
export async function convertImageFormat(
  file: File,
  targetMime: 'image/png' | 'image/jpeg' | 'image/webp',
  quality: number = 0.95
): Promise<{ blob: Blob; dataUrl: string }> {
  const dataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(dataUrl);

  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  if (targetMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(img, 0, 0);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve({ blob, dataUrl: canvas.toDataURL(targetMime, quality) });
        } else {
          reject(new Error('Failed to convert image in canvas'));
        }
      },
      targetMime,
      quality
    );
  });
}

// 9. DOCX to TXT
export async function convertDocxToTxt(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

// 10. JSON to YAML
export async function convertJsonToYaml(jsonStr: string): Promise<string> {
  const YAML = (await import('yaml')).default;
  const data = JSON.parse(jsonStr);
  return YAML.stringify(data);
}

// 11. YAML to JSON
export async function convertYamlToJson(yamlStr: string): Promise<string> {
  const YAML = (await import('yaml')).default;
  const data = YAML.parse(yamlStr);
  return JSON.stringify(data, null, 2);
}

// 12. HTML to Markdown
export function convertHtmlToMarkdown(htmlStr: string): string {
  if (typeof window === 'undefined') return htmlStr;
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlStr, 'text/html');

  function nodeToMd(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent || '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';

    const el = node as HTMLElement;
    const tag = el.tagName.toLowerCase();
    const childrenMd = Array.from(el.childNodes).map(nodeToMd).join('');

    switch (tag) {
      case 'h1': return `\n# ${childrenMd.trim()}\n\n`;
      case 'h2': return `\n## ${childrenMd.trim()}\n\n`;
      case 'h3': return `\n### ${childrenMd.trim()}\n\n`;
      case 'h4': return `\n#### ${childrenMd.trim()}\n\n`;
      case 'p': return `\n${childrenMd.trim()}\n\n`;
      case 'strong':
      case 'b': return `**${childrenMd}**`;
      case 'em':
      case 'i': return `*${childrenMd}*`;
      case 'code': return `\`${childrenMd}\``;
      case 'pre': return `\n\`\`\`\n${childrenMd.trim()}\n\`\`\`\n\n`;
      case 'li': return `\n- ${childrenMd.trim()}`;
      case 'ul':
      case 'ol': return `\n${childrenMd}\n\n`;
      case 'blockquote': return `\n> ${childrenMd.trim()}\n\n`;
      case 'a': return `[${childrenMd}](${el.getAttribute('href') || ''})`;
      default: return childrenMd;
    }
  }

  return nodeToMd(doc.body).trim();
}

// 13. Excel (.xlsx / .xls) to CSV
export async function convertExcelToCsv(file: File): Promise<string> {
  const XLSX = await import('xlsx');
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) throw new Error('Excel 文件中未找到有效工作表');
  const worksheet = workbook.Sheets[firstSheetName];
  return XLSX.utils.sheet_to_csv(worksheet);
}

// 14. Excel (.xlsx / .xls) to JSON
export async function convertExcelToJson(file: File): Promise<string> {
  const XLSX = await import('xlsx');
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) throw new Error('Excel 文件中未找到有效工作表');
  const worksheet = workbook.Sheets[firstSheetName];
  const json = XLSX.utils.sheet_to_json(worksheet);
  return JSON.stringify(json, null, 2);
}

// 15. Excel (.xlsx / .xls) to Markdown Table
export async function convertExcelToMarkdown(file: File): Promise<string> {
  const csv = await convertExcelToCsv(file);
  return convertCsvToMarkdownTable(csv);
}

// 16. CSV to Excel (.xlsx)
export async function convertCsvToExcel(csvContent: string): Promise<Blob> {
  const XLSX = await import('xlsx');
  const parsed = Papa.parse<string[]>(csvContent.trim(), { skipEmptyLines: true });
  const worksheet = XLSX.utils.aoa_to_sheet(parsed.data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

// 17. JSON to Excel (.xlsx)
export async function convertJsonToExcel(jsonContent: string): Promise<Blob> {
  const XLSX = await import('xlsx');
  const data = JSON.parse(jsonContent);
  const rows = Array.isArray(data) ? data : [data];
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

// 18. Merge multiple PDFs into a single PDF
export async function mergePdfs(
  files: File[],
  onProgress?: (msg: string) => void
): Promise<Blob> {
  const { PDFDocument } = await import('pdf-lib');
  const mergedPdf = await PDFDocument.create();

  for (let i = 0; i < files.length; i++) {
    onProgress?.(`正在合并第 ${i + 1}/${files.length} 个 PDF: ${files[i].name}`);
    const bytes = await files[i].arrayBuffer();
    const pdf = await PDFDocument.load(bytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  onProgress?.('正在生成合并后的 PDF 二进制流...');
  const mergedBytes = await mergedPdf.save();
  return new Blob([new Uint8Array(mergedBytes)], { type: 'application/pdf' });
}

// 19. Split single PDF into per-page PDFs packaged as ZIP
export async function splitPdfToZip(
  file: File,
  onProgress?: (msg: string) => void
): Promise<{ blob: Blob; pageCount: number }> {
  const { PDFDocument } = await import('pdf-lib');
  const JSZip = (await import('jszip')).default;

  onProgress?.('正在读取 PDF 页面结构...');
  const bytes = await file.arrayBuffer();
  const srcPdf = await PDFDocument.load(bytes);
  const pageCount = srcPdf.getPageCount();
  const zip = new JSZip();
  const baseName = file.name.replace(/\.[^/.]+$/, '');

  for (let i = 0; i < pageCount; i++) {
    onProgress?.(`正在拆分第 ${i + 1}/${pageCount} 页...`);
    const singlePdf = await PDFDocument.create();
    const [copiedPage] = await singlePdf.copyPages(srcPdf, [i]);
    singlePdf.addPage(copiedPage);
    const pdfBytes = await singlePdf.save();
    zip.file(`${baseName}_page_${String(i + 1).padStart(3, '0')}.pdf`, pdfBytes);
  }

  onProgress?.('正在打包为 ZIP 压缩包...');
  const blob = await zip.generateAsync({ type: 'blob' });
  return { blob, pageCount };
}

// 20. Package DataURL images into a single ZIP archive
export async function zipDataUrls(
  dataUrls: string[],
  baseName: string,
  ext: string = '.png'
): Promise<Blob> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();

  dataUrls.forEach((dataUrl, idx) => {
    const base64Data = dataUrl.split(',')[1];
    if (base64Data) {
      zip.file(`${baseName}_page_${String(idx + 1).padStart(3, '0')}${ext}`, base64Data, {
        base64: true,
      });
    }
  });

  return zip.generateAsync({ type: 'blob' });
}



