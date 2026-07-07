
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType
} from "docx";
import { ExamOutput, SingleExamCode } from "../types";

const FONT = "Times New Roman";
const SIZE_NORMAL = 26; // 13pt
const SIZE_HEADING = 32; // 16pt
const SIZE_SECTION = 28; // 14pt

const makeRun = (text: string, options: Partial<{bold: boolean; italic: boolean; size: number; color: string}> = {}): TextRun =>
  new TextRun({ text, font: FONT, size: options.size || SIZE_NORMAL, bold: options.bold, italics: options.italic, color: options.color });

const parseRichText = (text: string): TextRun[] => {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
  return parts.map(part => {
    if (part.startsWith('**') && part.endsWith('**')) return makeRun(part.slice(2, -2), { bold: true });
    if (part.startsWith('*') && part.endsWith('*')) return makeRun(part.slice(1, -1), { italic: true });
    return makeRun(part);
  });
};

const makeParagraph = (text: string, options: Partial<{
  bold: boolean; center: boolean; size: number; spaceBefore: number; spaceAfter: number; indent: number;
}> = {}): Paragraph => {
  return new Paragraph({
    children: options.bold ? [makeRun(text, { bold: true, size: options.size })] : parseRichText(text),
    alignment: options.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing: { before: options.spaceBefore || 120, after: options.spaceAfter || 120 },
    indent: options.indent ? { left: options.indent } : undefined,
  });
};

const makeTableFromMarkdown = (lines: string[]): Table => {
  const rows: TableRow[] = [];
  lines.forEach((line, idx) => {
    let clean = line.trim();
    if (clean.startsWith('|')) clean = clean.substring(1);
    if (clean.endsWith('|')) clean = clean.substring(0, clean.length - 1);
    if (/^[\s\-|:]+$/.test(clean)) return; // separator row

    const cells = clean.split('|').map(c => c.trim());
    const isHeader = idx === 0;

    rows.push(new TableRow({
      children: cells.map(cellText => new TableCell({
        children: [new Paragraph({
          children: [makeRun(cellText.replace(/\*\*/g, ''), { bold: isHeader, size: SIZE_NORMAL })],
          spacing: { before: 60, after: 60 }
        })],
        shading: isHeader ? { type: ShadingType.SOLID, color: "1A3A6E", fill: "1A3A6E" } : undefined,
        borders: {
          top: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
          bottom: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
          left: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
          right: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        },
        width: { size: Math.floor(5000 / cells.length), type: WidthType.PERCENTAGE },
        margins: { top: 80, bottom: 80, left: 100, right: 100 },
      })),
    }));
  });

  return new Table({
    rows,
    width: { size: 5000, type: WidthType.PERCENTAGE },
  });
};

const markdownToDocxElements = (markdown: string): (Paragraph | Table)[] => {
  const lines = markdown.split('\n');
  const elements: (Paragraph | Table)[] = [];
  let tableBuffer: string[] = [];
  let inTable = false;

  const flushTable = () => {
    if (tableBuffer.length > 0) {
      elements.push(makeTableFromMarkdown(tableBuffer));
      tableBuffer = [];
      inTable = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    // Table detection
    if (line.startsWith('|')) {
      inTable = true;
      tableBuffer.push(line);
      continue;
    }
    if (inTable) flushTable();

    if (!line) {
      elements.push(new Paragraph({ text: "", spacing: { after: 80 } }));
      continue;
    }

    if (line.startsWith('# ')) {
      elements.push(new Paragraph({
        children: [makeRun(line.substring(2), { bold: true, size: SIZE_HEADING })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 360, after: 240 }
      }));
    } else if (line.startsWith('## ')) {
      elements.push(new Paragraph({
        children: [makeRun(line.substring(3), { bold: true, size: SIZE_SECTION })],
        spacing: { before: 300, after: 180 }
      }));
    } else if (line.startsWith('### ')) {
      elements.push(new Paragraph({
        children: [makeRun(line.substring(4), { bold: true, size: SIZE_NORMAL })],
        spacing: { before: 240, after: 120 }
      }));
    } else if (line.startsWith('---')) {
      elements.push(new Paragraph({
        text: "",
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, space: 1, color: "auto" } },
        spacing: { before: 120, after: 120 }
      }));
    } else if (line.startsWith('>')) {
      const text = line.substring(1).trim();
      elements.push(new Paragraph({
        children: parseRichText(text),
        indent: { left: 720 },
        border: { left: { style: BorderStyle.SINGLE, size: 12, space: 4, color: "1A3A6E" } },
        spacing: { before: 60, after: 60 }
      }));
    } else {
      const questionMatch = line.match(/^\*\*(\d+)\.\*\*\s*(.*)/) || line.match(/^(\d+)\.\s+(.*)/);
      const optionMatch = line.match(/^\*\*([A-C])\.\*\*\s*(.*)/) || line.match(/^([A-D])\.\s+(.*)/);

      if (questionMatch) {
        elements.push(new Paragraph({
          children: [
            makeRun(`${questionMatch[1]}.`, { bold: true }),
            makeRun(' '),
            ...parseRichText(questionMatch[2])
          ],
          spacing: { before: 200, after: 60 }
        }));
      } else if (optionMatch) {
        elements.push(new Paragraph({
          children: [
            makeRun(`${optionMatch[1]}.`, { bold: true }),
            makeRun(' '),
            ...parseRichText(optionMatch[2])
          ],
          indent: { left: 720 },
          spacing: { before: 40, after: 40 }
        }));
      } else {
        elements.push(new Paragraph({
          children: parseRichText(line),
          spacing: { before: 60, after: 60 }
        }));
      }
    }
  }
  if (inTable) flushTable();
  return elements;
};

const createDocumentWithContent = (title: string, content: string): Document => {
  return new Document({
    creator: "EduExam Pro - Đinh Thành",
    title,
    styles: {
      default: {
        document: { run: { font: FONT, size: SIZE_NORMAL } }
      }
    },
    sections: [{
      properties: {
        page: {
          margin: { top: 1134, right: 851, bottom: 1134, left: 1134 } // ~2cm margins
        }
      },
      children: markdownToDocxElements(content),
    }]
  });
};

// Export single exam as Word
export const downloadExamAsDocx = async (exam: SingleExamCode, grade: number): Promise<void> => {
  const title = `Đề kiểm tra Tiếng Anh ${grade} - Mã đề ${exam.code}`;
  const doc = createDocumentWithContent(title, exam.content);
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `De_TA${grade}_Ma${exam.code}_${Date.now()}.docx`);
};

// Export answer key as Word
export const downloadAnswerKeyAsDocx = async (exam: SingleExamCode, grade: number): Promise<void> => {
  const title = `Đáp án - Tiếng Anh ${grade} - Mã đề ${exam.code}`;
  const doc = createDocumentWithContent(title, exam.answerKey);
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `DapAn_TA${grade}_Ma${exam.code}_${Date.now()}.docx`);
};

// Export matrix as Word
export const downloadMatrixAsDocx = async (output: ExamOutput, grade: number, examType: string): Promise<void> => {
  const title = `Ma trận đề kiểm tra Tiếng Anh ${grade}`;
  const content = `# MA TRẬN ĐỀ KIỂM TRA\n## Môn: Tiếng Anh ${grade} - ${examType}\n\n${output.matrix}\n\n---\n\n# BẢNG ĐẶC TẢ KỸ THUẬT\n\n${output.spec}`;
  const doc = createDocumentWithContent(title, content);
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `MaTran_DacTa_TA${grade}_${Date.now()}.docx`);
};

// Export listening scripts as Word
export const downloadListeningScriptsAsDocx = async (output: ExamOutput, grade: number): Promise<void> => {
  let content = `# SCRIPT BÀI NGHE - TIẾNG ANH ${grade}\n\n`;
  output.exams.forEach((exam, idx) => {
    content += `## MÃ ĐỀ ${exam.code}\n\n`;
    content += `### TASK 1 - BÀI NGHE ĐỘC THOẠI (MONOLOGUE)\n\n`;
    content += `> *Hướng dẫn: Giáo viên đọc 2 lần, tốc độ bình thường, rõ ràng*\n\n`;
    content += exam.listeningTask1.script + '\n\n';
    content += `**Câu hỏi Task 1:**\n`;
    exam.listeningTask1.questions.forEach((q, i) => {
      content += `${q}\n`;
      content += `*Đáp án: ${exam.listeningTask1.answers[i]}*\n\n`;
    });
    content += `---\n\n`;
    content += `### TASK 2 - BÀI NGHE HỘI THOẠI (DIALOGUE)\n\n`;
    content += `> *Nhân vật: ${exam.listeningTask2.character1 || 'Speaker A'} và ${exam.listeningTask2.character2 || 'Speaker B'}*\n\n`;
    content += `> *Hướng dẫn: Giáo viên đọc vai 2 nhân vật hoặc dùng 2 giọng đọc, 2 lần*\n\n`;
    content += exam.listeningTask2.script + '\n\n';
    content += `**Câu hỏi Task 2:**\n`;
    exam.listeningTask2.questions.forEach((q, i) => {
      content += `${q}\n`;
      content += `*Đáp án: ${exam.listeningTask2.answers[i]}*\n\n`;
    });
    if (idx < output.exams.length - 1) content += `\n===\n\n`;
  });

  const doc = createDocumentWithContent(`Script Bài Nghe - TA${grade}`, content);
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `Script_BaiNghe_TA${grade}_${Date.now()}.docx`);
};

const triggerDownload = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// TTS: Play listening script using Web Speech API
export const playListeningScript = (
  script: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (e: string) => void
): SpeechSynthesisUtterance | null => {
  if (!('speechSynthesis' in window)) {
    onError?.('Trình duyệt không hỗ trợ tính năng đọc văn bản. Vui lòng dùng Chrome hoặc Edge.');
    return null;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(script);
  utter.lang = 'en-US';
  utter.rate = 0.85;
  utter.pitch = 1.0;
  utter.volume = 1.0;
  // Try to use a good English voice
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(v =>
    v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Microsoft'))
  ) || voices.find(v => v.lang.startsWith('en'));
  if (preferredVoice) utter.voice = preferredVoice;
  utter.onstart = () => onStart?.();
  utter.onend = () => onEnd?.();
  utter.onerror = (e) => onError?.(e.error || 'Lỗi khi đọc văn bản');
  window.speechSynthesis.speak(utter);
  return utter;
};

export const stopListeningScript = (): void => {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
};
