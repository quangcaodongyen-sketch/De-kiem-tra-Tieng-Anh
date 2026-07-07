
import { GoogleGenAI, Type, Schema, Part } from "@google/genai";
import { SYSTEM_PROMPT, AI_MODELS } from "../constants";
import { ExamConfig, ExamOutput } from "../types";
import { ALL_UNITS } from "../data/units";

// Build user prompt from ExamConfig
const buildUserPrompt = (config: ExamConfig): string => {
  const gradeUnits = ALL_UNITS[config.grade];
  const semesterUnits = config.semester === 1 ? gradeUnits.hk1 : gradeUnits.hk2;
  const selectedUnitData = semesterUnits.filter(u => config.selectedUnits.includes(u.id));

  const examTypeLabel = {
    '15min': 'Kiểm tra 15 phút',
    'midterm': 'Kiểm tra Giữa học kỳ (45 phút)',
    'finalterm': 'Kiểm tra Cuối học kỳ (60 phút)',
  }[config.examType];

  const difficultyLabel = {
    'basic': 'Cơ bản (40% NB + 40% TH + 20% VD)',
    'standard': 'Chuẩn (30% NB + 40% TH + 20% VD + 10% VDC)',
    'advanced': 'Nâng cao (20% NB + 30% TH + 30% VD + 20% VDC)',
  }[config.difficulty];

  const unitsDescription = selectedUnitData.map(u => `
- **${u.name}**
  - Chủ đề: ${u.topics.join(', ')}
  - Ngữ pháp: ${u.grammar.join(', ')}
  - Từ vựng: ${u.vocabulary.join(', ')}
  - Chức năng ngôn ngữ: ${u.functions.join(', ')}`
  ).join('\n');

  return `
## YÊU CẦU BIÊN SOẠN ĐỀ KIỂM TRA

**Thông tin đề thi:**
- Môn học: Tiếng Anh lớp ${config.grade} - Bộ sách Global Success (Kết nối tri thức)
- Loại đề: ${examTypeLabel}
- Học kỳ: ${config.semester}
- Mức độ: ${difficultyLabel}
- Số mã đề cần tạo: ${config.numCodes} mã đề

**Nội dung kiến thức (các Unit được chọn):**
${unitsDescription}

**Yêu cầu cụ thể:**
1. Tạo đúng ${config.numCodes} mã đề khác nhau (code: "001", "002", ... "${config.numCodes.toString().padStart(3, '0')}")
2. ${config.examType === '15min' ? 'KHÔNG có phần Listening. Chỉ có Language (Phonetics + Vocab + Grammar)' : 'Có đầy đủ 4 phần: Listening, Language, Reading, Writing'}
3. Bài nghe Task 1: độc thoại (monologue), 5 câu T/F
4. Bài nghe Task 2: hội thoại 2 nhân vật (dialogue), 5 câu MC (A/B/C)
5. Nội dung câu hỏi phải lấy từ các unit đã chỉ định, KHÔNG ra ngoài chương trình
6. Đảm bảo mỗi mã đề có câu hỏi khác nhau (không lặp), cùng cấu trúc và mức độ
7. Xuất đầy đủ: ma trận, đặc tả, nội dung đề, đáp án, script bài nghe (văn bản)

**Lưu ý đặc biệt:**
- Script bài nghe phải viết bằng tiếng Anh, tự nhiên, phù hợp với lứa tuổi THCS
- Câu hỏi T/F phải dựa TRỰC TIẾP vào thông tin trong script (không suy luận)
- Phương án A/B/C trong Task 2 phải rõ ràng, nhiễu hợp lý
- Đáp án phải chính xác 100%, ghi rõ mức độ nhận thức (NB/TH/VD/VDC)

Hãy bắt đầu biên soạn đề thi ngay bây giờ.`;
};

// Main generation function
export const generateExams = async (
  config: ExamConfig,
  apiKey: string,
  onProgress?: (step: string) => void
): Promise<ExamOutput> => {
  if (!apiKey) {
    throw new Error("Vui lòng nhập API Key Gemini trong phần Cài đặt để sử dụng ứng dụng.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const userPrompt = buildUserPrompt(config);

  const listeningTaskSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      type: { type: Type.STRING },
      script: { type: Type.STRING },
      character1: { type: Type.STRING },
      character2: { type: Type.STRING },
      questions: { type: Type.ARRAY, items: { type: Type.STRING } },
      questionType: { type: Type.STRING },
      answers: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: ['type', 'script', 'questions', 'questionType', 'answers'],
  };

  const singleExamSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      code: { type: Type.STRING },
      content: { type: Type.STRING },
      answerKey: { type: Type.STRING },
      listeningTask1: listeningTaskSchema,
      listeningTask2: listeningTaskSchema,
    },
    required: ['code', 'content', 'answerKey', 'listeningTask1', 'listeningTask2'],
  };

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      matrix: { type: Type.STRING, description: 'Ma trận đề thi (Markdown table)' },
      spec: { type: Type.STRING, description: 'Bảng đặc tả kỹ thuật (Markdown table)' },
      analysisNote: { type: Type.STRING, description: 'Ghi chú phân tích cách sinh đề' },
      exams: {
        type: Type.ARRAY,
        items: singleExamSchema,
        description: 'Danh sách các mã đề',
      },
    },
    required: ['matrix', 'spec', 'analysisNote', 'exams'],
  };

  let lastError: any = null;

  for (const modelName of AI_MODELS) {
    try {
      onProgress?.(`Đang dùng model: ${modelName}...`);
      console.log(`[GeminiService] Attempting with model: ${modelName}`);

      const response = await ai.models.generateContent({
        model: modelName,
        contents: { parts: [{ text: userPrompt }] },
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          temperature: 0.8,
          maxOutputTokens: 65536,
        },
      });

      const text = response.text;
      if (!text) {
        const finishReason = response.candidates?.[0]?.finishReason;
        throw new Error(`AI không trả về nội dung (Finish Reason: ${finishReason}) với model ${modelName}.`);
      }

      const parsed = JSON.parse(text) as ExamOutput;

      // Validate structure
      if (!parsed.exams || parsed.exams.length === 0) {
        throw new Error('Kết quả từ AI không có nội dung đề thi. Vui lòng thử lại.');
      }

      onProgress?.('Hoàn tất!');
      return parsed;

    } catch (error: any) {
      console.error(`[GeminiService] Error with model ${modelName}:`, error);
      lastError = error;
      // Continue to next model
      continue;
    }
  }

  throw lastError || new Error("Tất cả các model AI đều thất bại. Vui lòng kiểm tra API Key và thử lại.");
};
