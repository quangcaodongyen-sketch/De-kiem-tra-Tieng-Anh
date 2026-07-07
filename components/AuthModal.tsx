import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/authService';
import { User } from '../types';

interface AuthModalProps {
  onSuccess: (user: User) => void;
  onClose?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onSuccess, onClose }) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setMessage({ type: 'error', text: 'Vui lòng nhập đầy đủ thông tin.' }); return; }
    setLoading(true); setMessage(null);
    const result = loginUser(email, password);
    setLoading(false);
    if (result.success && result.user) {
      setMessage({ type: 'success', text: result.message });
      setTimeout(() => onSuccess(result.user!), 500);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) { setMessage({ type: 'error', text: 'Vui lòng nhập đầy đủ thông tin.' }); return; }
    if (password !== confirmPassword) { setMessage({ type: 'error', text: 'Mật khẩu xác nhận không khớp.' }); return; }
    setLoading(true); setMessage(null);
    const result = registerUser(name, email, password);
    setLoading(false);
    if (result.success && result.user) {
      setMessage({ type: 'success', text: 'Đăng ký thành công! Đang đăng nhập...' });
      // Auto login
      const loginResult = loginUser(email, password);
      if (loginResult.success && loginResult.user) setTimeout(() => onSuccess(loginResult.user!), 800);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0f2044] to-[#1a3a6e] p-6 text-white text-center relative">
          {onClose && (
            <button onClick={onClose} className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors">
              <i className="fa-solid fa-times text-lg"></i>
            </button>
          )}
          <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-white/20">
            <i className="fa-solid fa-graduation-cap text-2xl text-yellow-400"></i>
          </div>
          <h2 className="text-xl font-bold">EduExam Pro</h2>
          <p className="text-white/70 text-sm mt-1">Ra Đề Tiếng Anh THCS Global Success</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-gray-200">
          {(['login', 'register'] as const).map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setMessage(null); }}
              className={`flex-1 py-3 font-semibold text-sm transition-all ${tab === t ? 'text-[#0f2044] border-b-2 border-[#f0a500]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t === 'login' ? '🔑 Đăng nhập' : '📝 Đăng ký'}
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="p-6">
          {message && (
            <div className={`mb-4 p-3 rounded-lg text-sm flex items-center gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
              <i className={`fa-solid ${message.type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}`}></i>
              {message.text}
            </div>
          )}

          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email hoặc tên đăng nhập</label>
                <input
                  type="text" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Email hoặc 'admin' để đăng nhập Admin"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30 focus:border-[#0f2044]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mật khẩu</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu..."
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30 focus:border-[#0f2044] pr-10"
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <i className={`fa-solid ${showPwd ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
                  </button>
                </div>
              </div>
              <button
                type="submit" disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#0f2044] to-[#1a3a6e] text-white font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <><span className="loading-dot"></span><span className="loading-dot"></span><span className="loading-dot"></span></> : <><i className="fa-solid fa-right-to-bracket"></i> Đăng nhập</>}
              </button>
              <p className="text-center text-xs text-gray-500">
                Admin: email <strong>admin</strong> | Mật khẩu theo tài khoản được cấp
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Họ và tên</label>
                <input
                  type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="Nhập họ và tên của bạn..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30 focus:border-[#0f2044]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30 focus:border-[#0f2044]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mật khẩu</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="Ít nhất 6 ký tự"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30 focus:border-[#0f2044] pr-10"
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <i className={`fa-solid ${showPwd ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Xác nhận mật khẩu</label>
                <input
                  type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30 focus:border-[#0f2044]"
                />
              </div>
              <button
                type="submit" disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#f0a500] to-[#ffd166] text-[#0f2044] font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <><span className="loading-dot"></span><span className="loading-dot"></span></> : <><i className="fa-solid fa-user-plus"></i> Đăng ký dùng thử</>}
              </button>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
                <i className="fa-solid fa-circle-info mr-1"></i>
                Tài khoản dùng thử được tạo <strong>3 đề/ngày</strong>. Liên hệ Admin để nâng cấp VIP.
                <br/>📞 Zalo: <strong>0915213717</strong> (Thầy Đinh Thành)
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
