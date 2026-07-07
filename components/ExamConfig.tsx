import React, { useState } from 'react';
import { ExamConfig, GradeLevel, Semester, ExamType, DifficultyLevel, NumCodes } from '../types';
import { getUnitsForGradeAndSemester } from '../data/units';
import { EXAM_TYPE_LABELS, DIFFICULTY_LABELS } from '../constants';

interface ExamConfigProps {
  onSubmit: (config: ExamConfig) => void;
  disabled?: boolean;
}

export const ExamConfigPanel: React.FC<ExamConfigProps> = ({ onSubmit, disabled }) => {
  const [grade, setGrade] = useState<GradeLevel>(8);
  const [semester, setSemester] = useState<Semester>(1);
  const [examType, setExamType] = useState<ExamType>('midterm');
  const [selectedUnits, setSelectedUnits] = useState<string[]>([]);
  const [numCodes, setNumCodes] = useState<NumCodes>(2);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('standard');

  const availableUnits = getUnitsForGradeAndSemester(grade, semester);

  const handleGradeChange = (g: GradeLevel) => {
    setGrade(g);
    setSelectedUnits([]);
  };
  const handleSemesterChange = (s: Semester) => {
    setSemester(s);
    setSelectedUnits([]);
  };

  const toggleUnit = (id: string) => {
    setSelectedUnits(prev =>
      prev.includes(id) ? prev.filter(u => u !== id) : [...prev, id]
    );
  };
  const selectAllUnits = () => setSelectedUnits(availableUnits.map(u => u.id));
  const clearAllUnits = () => setSelectedUnits([]);

  const handleSubmit = () => {
    if (selectedUnits.length === 0) {
      alert('Vui lòng chọn ít nhất 1 Unit để tạo đề thi.');
      return;
    }
    onSubmit({ grade, semester, examType, selectedUnits, numCodes, difficulty });
  };

  const canSubmit = selectedUnits.length > 0 && !disabled;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Step 1: Grade & Semester */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-[#0f2044] mb-4 flex items-center gap-2">
          <span className="w-6 h-6 bg-[#0f2044] text-white rounded-full text-xs flex items-center justify-center font-bold">1</span>
          Lớp & Học kỳ
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-2 block uppercase tracking-wide">Lớp</label>
            <div className="grid grid-cols-4 gap-2">
              {([6, 7, 8, 9] as GradeLevel[]).map(g => (
                <button
                  key={g}
                  onClick={() => handleGradeChange(g)}
                  className={`py-2.5 rounded-xl font-bold text-sm transition-all ${grade === g ? 'bg-[#0f2044] text-white shadow-md shadow-[#0f2044]/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-2 block uppercase tracking-wide">Học kỳ</label>
            <div className="grid grid-cols-2 gap-2">
              {([1, 2] as Semester[]).map(s => (
                <button
                  key={s}
                  onClick={() => handleSemesterChange(s)}
                  className={`py-2.5 rounded-xl font-bold text-sm transition-all ${semester === s ? 'bg-[#0f2044] text-white shadow-md shadow-[#0f2044]/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  HK {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Exam Type */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-[#0f2044] mb-4 flex items-center gap-2">
          <span className="w-6 h-6 bg-[#0f2044] text-white rounded-full text-xs flex items-center justify-center font-bold">2</span>
          Loại đề kiểm tra
        </h3>
        <div className="space-y-2">
          {(Object.entries(EXAM_TYPE_LABELS) as [ExamType, string][]).map(([type, label]) => (
            <label
              key={type}
              className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${examType === type ? 'border-[#0f2044] bg-[#0f2044]/5' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
            >
              <input type="radio" name="examType" value={type} checked={examType === type} onChange={() => setExamType(type)} className="accent-[#0f2044]" />
              <div>
                <div className={`font-semibold text-sm ${examType === type ? 'text-[#0f2044]' : 'text-gray-700'}`}>
                  {type === '15min' && '⏱ '}{type === 'midterm' && '📝 '}{type === 'finalterm' && '📚 '}
                  {label}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {type === '15min' && 'Language only: Phonetics, Vocab, Grammar'}
                  {type === 'midterm' && 'Đầy đủ 4 kỹ năng: Listening, Language, Reading, Writing'}
                  {type === 'finalterm' && 'Đầy đủ 4 kỹ năng, độ khó và số câu tăng hơn'}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Step 3: Units */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#0f2044] flex items-center gap-2">
            <span className="w-6 h-6 bg-[#0f2044] text-white rounded-full text-xs flex items-center justify-center font-bold">3</span>
            Chọn Unit ({selectedUnits.length}/{availableUnits.length})
          </h3>
          <div className="flex gap-2">
            <button onClick={selectAllUnits} className="text-xs px-3 py-1.5 bg-[#0f2044]/10 text-[#0f2044] rounded-lg font-semibold hover:bg-[#0f2044]/20 transition-colors">
              Tất cả
            </button>
            <button onClick={clearAllUnits} className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Bỏ chọn
            </button>
          </div>
        </div>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {availableUnits.map(unit => (
            <label
              key={unit.id}
              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedUnits.includes(unit.id) ? 'border-[#0f2044] bg-[#0f2044]/5' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="mt-0.5">
                <input
                  type="checkbox" checked={selectedUnits.includes(unit.id)} onChange={() => toggleUnit(unit.id)}
                  className="w-4 h-4 accent-[#0f2044] rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className={`font-semibold text-sm ${selectedUnits.includes(unit.id) ? 'text-[#0f2044]' : 'text-gray-700'}`}>
                  {unit.name}
                </div>
                <div className="text-xs text-gray-400 truncate">{unit.topics.slice(0, 3).join(' • ')}</div>
              </div>
            </label>
          ))}
        </div>
        {selectedUnits.length === 0 && (
          <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
            <i className="fa-solid fa-triangle-exclamation"></i>
            Chọn ít nhất 1 unit để tạo đề thi
          </p>
        )}
      </div>

      {/* Step 4: Number of codes & Difficulty */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-[#0f2044] mb-4 flex items-center gap-2">
          <span className="w-6 h-6 bg-[#0f2044] text-white rounded-full text-xs flex items-center justify-center font-bold">4</span>
          Cấu hình đề thi
        </h3>

        <div className="mb-4">
          <label className="text-xs font-semibold text-gray-500 mb-2 block uppercase tracking-wide">
            Số mã đề: <span className="text-[#f0a500]">{numCodes} mã</span>
          </label>
          <div className="flex gap-2">
            {([1, 2, 3, 4, 5] as NumCodes[]).map(n => (
              <button
                key={n}
                onClick={() => setNumCodes(n)}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${numCodes === n ? 'bg-[#f0a500] text-white shadow-md shadow-[#f0a500]/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">Mỗi mã đề có câu hỏi khác nhau, cùng cấu trúc</p>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-2 block uppercase tracking-wide">Mức độ đề</label>
          <div className="space-y-2">
            {(Object.entries(DIFFICULTY_LABELS) as [DifficultyLevel, string][]).map(([diff, label]) => (
              <label
                key={diff}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer transition-all ${difficulty === diff ? 'border-[#f0a500] bg-[#f0a500]/5' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <input type="radio" name="diff" value={diff} checked={difficulty === diff} onChange={() => setDifficulty(diff)} className="accent-[#f0a500]" />
                <div>
                  <span className={`font-semibold text-sm ${difficulty === diff ? 'text-[#c87900]' : 'text-gray-700'}`}>
                    {diff === 'basic' && '🟢 '}{diff === 'standard' && '🔵 '}{diff === 'advanced' && '🔴 '}
                    {label.split(' (')[0]}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">({label.split('(')[1]?.replace(')', '')})</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${canSubmit
          ? 'bg-gradient-to-r from-[#0f2044] to-[#1a3a6e] text-white hover:-translate-y-0.5 shadow-lg shadow-[#0f2044]/30 hover:shadow-xl hover:shadow-[#0f2044]/40'
          : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
      >
        <i className="fa-solid fa-wand-magic-sparkles"></i>
        {disabled ? 'Đang tạo đề...' : `Tạo ${numCodes} mã đề Tiếng Anh ${grade}`}
        {!disabled && <i className="fa-solid fa-arrow-right text-sm opacity-70"></i>}
      </button>
    </div>
  );
};
