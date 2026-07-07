import React, { useState } from 'react';
import { ExamOutput, SingleExamCode } from '../types';
import {
  downloadExamAsDocx, downloadAnswerKeyAsDocx,
  downloadMatrixAsDocx, downloadListeningScriptsAsDocx,
  playListeningScript, stopListeningScript
} from '../services/docxService';

interface ExamDisplayProps {
  output: ExamOutput;
  grade: number;
  examType: string;
  onBack: () => void;
}

type MainTab = 'matrix' | 'exam' | 'answer' | 'listening';

export const ExamDisplay: React.FC<ExamDisplayProps> = ({ output, grade, examType, onBack }) => {
  const [activeExamIdx, setActiveExamIdx] = useState(0);
  const [mainTab, setMainTab] = useState<MainTab>('exam');
  const [playingTask, setPlayingTask] = useState<null | 'task1' | 'task2'>(null);
  const [downloadingDocx, setDownloadingDocx] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeExam = output.exams[activeExamIdx];

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    showToast('Đã sao chép vào clipboard!');
  };

  const handleDownload = async (action: string, fn: () => Promise<void>) => {
    setDownloadingDocx(action);
    try { await fn(); showToast('Tải file thành công!'); }
    catch (e) { showToast('Lỗi khi tạo file. Vui lòng thử lại.'); }
    finally { setDownloadingDocx(null); }
  };

  const handlePlayTask = (taskNum: 'task1' | 'task2') => {
    if (playingTask === taskNum) {
      stopListeningScript();
      setPlayingTask(null);
      return;
    }
    const script = taskNum === 'task1' ? activeExam.listeningTask1.script : activeExam.listeningTask2.script;
    setPlayingTask(taskNum);
    playListeningScript(
      script,
      () => setPlayingTask(taskNum),
      () => setPlayingTask(null),
      (err) => { showToast(`Lỗi TTS: ${err}`); setPlayingTask(null); }
    );
  };

  const mainTabs: { id: MainTab; label: string; icon: string }[] = [
    { id: 'matrix', label: 'Ma trận & Đặc tả', icon: 'fa-table-cells' },
    { id: 'exam', label: 'Nội dung đề thi', icon: 'fa-file-alt' },
    { id: 'answer', label: 'Đáp án', icon: 'fa-key' },
    { id: 'listening', label: 'Bài nghe', icon: 'fa-headphones' },
  ];

  const getCurrentContent = (): string => {
    switch (mainTab) {
      case 'matrix': return output.matrix + '\n\n---\n\n' + output.spec;
      case 'exam': return activeExam.content;
      case 'answer': return activeExam.answerKey;
      case 'listening':
        const t1 = activeExam.listeningTask1;
        const t2 = activeExam.listeningTask2;
        return `TASK 1 - MONOLOGUE\n\n${t1.script}\n\nCâu hỏi:\n${t1.questions.map((q, i) => `${q} → ${t1.answers[i]}`).join('\n')}\n\n---\n\nTASK 2 - DIALOGUE\n\n${t2.script}\n\nCâu hỏi:\n${t2.questions.map((q, i) => `${q} → ${t2.answers[i]}`).join('\n')}`;
    }
  };

  const examTypeShort = examType === '15min' ? 'KT 15p' : examType === 'midterm' ? 'Giữa kỳ' : 'Cuối kỳ';

  return (
    <div className="animate-fade-in h-full flex flex-col">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-[#0f2044] text-white px-5 py-3 rounded-xl shadow-lg text-sm font-semibold animate-fade-in flex items-center gap-2">
          <i className="fa-solid fa-check-circle text-green-400"></i> {toast}
        </div>
      )}

      {/* Top bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <div>
          <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-[#0f2044] transition-colors text-sm font-medium mb-1">
            <i className="fa-solid fa-arrow-left"></i> Tạo đề mới
          </button>
          <h2 className="text-xl font-bold text-[#0f2044] flex items-center gap-2">
            <i className="fa-solid fa-check-circle text-green-500"></i>
            Đề thi đã tạo xong!
            <span className="text-sm bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
              {output.exams.length} mã đề
            </span>
          </h2>
          <p className="text-sm text-gray-500">Tiếng Anh {grade} - {examTypeShort}</p>
        </div>

        {/* Download All Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleDownload('matrix', () => downloadMatrixAsDocx(output, grade, examTypeShort))}
            disabled={!!downloadingDocx}
            className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            <i className="fa-solid fa-table-cells"></i>
            {downloadingDocx === 'matrix' ? 'Đang tải...' : 'Tải Ma trận + Đặc tả'}
          </button>
          <button
            onClick={() => handleDownload('listening', () => downloadListeningScriptsAsDocx(output, grade))}
            disabled={!!downloadingDocx}
            className="flex items-center gap-1.5 px-3 py-2 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700 disabled:opacity-50 transition-colors"
          >
            <i className="fa-solid fa-headphones"></i>
            {downloadingDocx === 'listening' ? 'Đang tải...' : 'Tải tất cả Script nghe'}
          </button>
        </div>
      </div>

      {/* Exam Code Tabs */}
      {output.exams.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {output.exams.map((exam, idx) => (
            <button
              key={exam.code}
              onClick={() => setActiveExamIdx(idx)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeExamIdx === idx ? 'bg-[#0f2044] text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#0f2044]/40'}`}
            >
              📋 Mã đề {exam.code}
            </button>
          ))}
        </div>
      )}

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        {/* Main Tabs */}
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {mainTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setMainTab(tab.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all ${mainTab === tab.id ? 'text-[#0f2044] border-b-2 border-[#f0a500] bg-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            >
              <i className={`fa-solid ${tab.icon} text-xs`}></i>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="px-5 py-2.5 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between gap-2">
          <div className="text-xs text-gray-400 flex items-center gap-1">
            <i className="fa-solid fa-file-circle-info"></i>
            {mainTab === 'exam' || mainTab === 'answer' ? `Mã đề: ${activeExam.code}` : mainTab === 'listening' ? `Bài nghe mã đề: ${activeExam.code}` : 'Dùng chung cho tất cả mã đề'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopy(getCurrentContent(), mainTab + activeExamIdx)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <i className={`fa-solid ${copiedId === mainTab + activeExamIdx ? 'fa-check text-green-600' : 'fa-copy'} text-xs`}></i>
              {copiedId === mainTab + activeExamIdx ? 'Đã sao chép' : 'Sao chép'}
            </button>
            {mainTab === 'exam' && (
              <button
                onClick={() => handleDownload('exam' + activeExamIdx, () => downloadExamAsDocx(activeExam, grade))}
                disabled={!!downloadingDocx}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 disabled:opacity-50 transition-colors"
              >
                <i className="fa-solid fa-file-word text-xs"></i>
                {downloadingDocx === 'exam' + activeExamIdx ? 'Đang tải...' : 'Tải đề Word'}
              </button>
            )}
            {mainTab === 'answer' && (
              <button
                onClick={() => handleDownload('key' + activeExamIdx, () => downloadAnswerKeyAsDocx(activeExam, grade))}
                disabled={!!downloadingDocx}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 disabled:opacity-50 transition-colors"
              >
                <i className="fa-solid fa-file-word text-xs"></i>
                {downloadingDocx === 'key' + activeExamIdx ? 'Đang tải...' : 'Tải đáp án Word'}
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {mainTab === 'listening' ? (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Task 1 */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-gray-200">
                  <div>
                    <h3 className="font-bold text-indigo-800 flex items-center gap-2">
                      <i className="fa-solid fa-microphone-lines text-indigo-500"></i>
                      Task 1: Bài nghe Độc thoại (Monologue)
                    </h3>
                    <p className="text-xs text-indigo-500 mt-0.5">5 câu hỏi True/False • Đọc 2 lần</p>
                  </div>
                  <button
                    onClick={() => handlePlayTask('task1')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${playingTask === 'task1' ? 'bg-red-500 text-white animate-pulse' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
                  >
                    <i className={`fa-solid ${playingTask === 'task1' ? 'fa-stop' : 'fa-play'} text-xs`}></i>
                    {playingTask === 'task1' ? 'Dừng' : 'Nghe thử (TTS)'}
                  </button>
                </div>
                <div className="p-5">
                  <div className="bg-indigo-50 rounded-xl p-4 mb-4 font-mono text-sm text-gray-800 leading-relaxed border border-indigo-100 whitespace-pre-wrap">
                    {activeExam.listeningTask1.script}
                  </div>
                  <h4 className="font-bold text-gray-700 mb-3 text-sm flex items-center gap-2">
                    <i className="fa-solid fa-list-check text-indigo-500"></i>
                    Câu hỏi & Đáp án:
                  </h4>
                  <div className="space-y-2">
                    {activeExam.listeningTask1.questions.map((q, i) => (
                      <div key={i} className="flex items-start gap-3 p-2.5 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-700 flex-1">{q}</span>
                        <span className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-bold ${activeExam.listeningTask1.answers[i] === 'True' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {activeExam.listeningTask1.answers[i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Task 2 */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-teal-50 to-emerald-50 border-b border-gray-200">
                  <div>
                    <h3 className="font-bold text-teal-800 flex items-center gap-2">
                      <i className="fa-solid fa-comments text-teal-500"></i>
                      Task 2: Bài nghe Hội thoại (Dialogue)
                    </h3>
                    <p className="text-xs text-teal-500 mt-0.5">
                      {activeExam.listeningTask2.character1 || 'Speaker A'} & {activeExam.listeningTask2.character2 || 'Speaker B'} • 5 câu hỏi A/B/C • Đọc 2 lần
                    </p>
                  </div>
                  <button
                    onClick={() => handlePlayTask('task2')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${playingTask === 'task2' ? 'bg-red-500 text-white animate-pulse' : 'bg-teal-600 text-white hover:bg-teal-700'}`}
                  >
                    <i className={`fa-solid ${playingTask === 'task2' ? 'fa-stop' : 'fa-play'} text-xs`}></i>
                    {playingTask === 'task2' ? 'Dừng' : 'Nghe thử (TTS)'}
                  </button>
                </div>
                <div className="p-5">
                  <div className="bg-teal-50 rounded-xl p-4 mb-4 font-mono text-sm text-gray-800 leading-relaxed border border-teal-100 whitespace-pre-wrap">
                    {activeExam.listeningTask2.script}
                  </div>
                  <h4 className="font-bold text-gray-700 mb-3 text-sm flex items-center gap-2">
                    <i className="fa-solid fa-list-check text-teal-500"></i>
                    Câu hỏi & Đáp án:
                  </h4>
                  <div className="space-y-2">
                    {activeExam.listeningTask2.questions.map((q, i) => (
                      <div key={i} className="flex items-start gap-3 p-2.5 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-700 flex-1">{q}</span>
                        <span className="flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                          {activeExam.listeningTask2.answers[i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* TTS Note */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700 flex items-start gap-3">
                <i className="fa-solid fa-circle-info mt-0.5 flex-shrink-0"></i>
                <div>
                  <p className="font-semibold mb-1">Lưu ý về tính năng nghe thử (TTS):</p>
                  <p className="text-xs leading-relaxed">Tính năng phát âm sử dụng Web Speech API của trình duyệt (miễn phí, không cần API). Để có giọng đọc chuẩn nhất, dùng Google Chrome. Giáo viên nên in Script bài nghe và tự đọc hoặc dùng phần mềm TTS chuyên dụng để tạo file audio.</p>
                  <button
                    onClick={() => handleDownload('listening', () => downloadListeningScriptsAsDocx(output, grade))}
                    className="mt-2 text-xs font-semibold text-amber-800 hover:underline flex items-center gap-1"
                  >
                    <i className="fa-solid fa-download"></i> Tải toàn bộ script bài nghe (.docx)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 min-h-[500px]">
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 leading-relaxed">
                {getCurrentContent()}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
