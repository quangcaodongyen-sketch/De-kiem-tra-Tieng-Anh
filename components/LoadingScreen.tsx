import React from 'react';

interface LoadingScreenProps {
  step?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ step }) => {
  const steps = [
    { icon: '📚', text: 'Phân tích nội dung unit...', delay: 0 },
    { icon: '🧠', text: 'AI đang soạn câu hỏi...', delay: 2 },
    { icon: '🎧', text: 'Tạo script bài nghe...', delay: 4 },
    { icon: '📝', text: 'Biên soạn ma trận & đặc tả...', delay: 6 },
    { icon: '✅', text: 'Hoàn thiện đề thi...', delay: 8 },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      {/* Central animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-[#0f2044]/10 border-t-[#f0a500] animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl">🎓</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-[#0f2044] mb-2 text-center">
        AI đang tạo đề thi Tiếng Anh...
      </h3>
      <p className="text-gray-500 text-sm mb-1 text-center">
        {step || 'Đang kết nối với Gemini AI...'}
      </p>
      <p className="text-gray-400 text-xs mb-8 text-center">
        Quá trình này có thể mất 30-90 giây tuỳ số mã đề
      </p>

      {/* Steps */}
      <div className="w-full max-w-sm space-y-3">
        {steps.map((s, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 shadow-sm animate-pulse"
            style={{ animationDelay: `${s.delay * 0.1}s`, animationDuration: `${1.5 + idx * 0.3}s` }}
          >
            <span className="text-xl">{s.icon}</span>
            <div className="flex-1">
              <div className="text-sm text-gray-600 font-medium">{s.text}</div>
              <div className="h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0f2044] to-[#f0a500] rounded-full"
                  style={{
                    width: `${20 + idx * 18}%`,
                    animation: `shimmer 2s infinite`,
                    backgroundSize: '200% 100%'
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-2">
        <span className="loading-dot"></span>
        <span className="loading-dot"></span>
        <span className="loading-dot"></span>
      </div>
      <p className="text-xs text-gray-400 mt-3">
        Powered by Google Gemini AI • Chuẩn tập huấn BGD
      </p>
    </div>
  );
};
