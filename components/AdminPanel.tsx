import React, { useState, useEffect } from 'react';
import { User, VipDuration } from '../types';
import { getAllUsers, activateVip, revokeVip, deleteUser, formatVipExpiry } from '../services/authService';

interface AdminPanelProps {
  currentAdmin: User;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentAdmin }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [vipDuration, setVipDuration] = useState<VipDuration>('1year');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchQ, setSearchQ] = useState('');
  const [showVipModal, setShowVipModal] = useState(false);

  const loadUsers = () => setUsers(getAllUsers());

  useEffect(() => { loadUsers(); }, []);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  const handleActivateVip = () => {
    if (!selectedUser) return;
    const result = activateVip(selectedUser.id, vipDuration, currentAdmin.id);
    if (result.success) {
      showToast('success', result.message);
      loadUsers();
      setShowVipModal(false);
      setSelectedUser(null);
    } else {
      showToast('error', result.message);
    }
  };

  const handleRevokeVip = (user: User) => {
    if (!confirm(`Thu hồi VIP của ${user.name}?`)) return;
    const result = revokeVip(user.id);
    showToast(result.success ? 'success' : 'error', result.message);
    loadUsers();
  };

  const handleDeleteUser = (user: User) => {
    if (!confirm(`Xóa tài khoản ${user.name}? Hành động này không thể hoàn tác.`)) return;
    const result = deleteUser(user.id);
    showToast(result.success ? 'success' : 'error', result.message);
    loadUsers();
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQ.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQ.toLowerCase())
  );

  const stats = {
    total: users.length,
    vip: users.filter(u => u.role === 'vip').length,
    trial: users.filter(u => u.role === 'trial').length,
  };

  const roleConfig = {
    vip: { label: 'VIP', bg: 'bg-yellow-100 text-yellow-800 border border-yellow-200' },
    trial: { label: 'Dùng thử', bg: 'bg-blue-100 text-blue-800 border border-blue-200' },
    admin: { label: 'Admin', bg: 'bg-red-100 text-red-800 border border-red-200' },
    guest: { label: 'Khách', bg: 'bg-gray-100 text-gray-700 border border-gray-200' },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold flex items-center gap-2 animate-fade-in ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          <i className={`fa-solid ${toast.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
          {toast.text}
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-[#0f2044] to-[#1a3a6e] rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <i className="fa-solid fa-shield-halved text-yellow-400"></i>
          Bảng quản trị Admin
        </h2>
        <p className="text-white/70 mt-1 text-sm">Xin chào, <strong>{currentAdmin.name}</strong> | Quản lý thành viên và kích hoạt VIP</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Tổng thành viên', value: stats.total, icon: 'fa-users', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Thành viên VIP', value: stats.vip, icon: 'fa-crown', color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Dùng thử', value: stats.trial, icon: 'fa-user-clock', color: 'text-gray-600', bg: 'bg-gray-50' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-xl p-4 text-center border border-black/5`}>
            <i className={`fa-solid ${s.icon} ${s.color} text-2xl mb-2`}></i>
            <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <i className="fa-solid fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
        <input
          type="text" value={searchQ} onChange={e => setSearchQ(e.target.value)}
          placeholder="Tìm kiếm theo tên hoặc email..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2044]/30"
        />
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <i className="fa-solid fa-list text-[#0f2044]"></i>
            Danh sách thành viên ({filteredUsers.length})
          </h3>
          <button onClick={loadUsers} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
            <i className="fa-solid fa-rotate-right"></i> Làm mới
          </button>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <i className="fa-solid fa-users-slash text-4xl mb-3"></i>
            <p className="text-sm">Chưa có thành viên nào đăng ký</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left">Tên / Email</th>
                  <th className="px-4 py-3 text-center">Loại TK</th>
                  <th className="px-4 py-3 text-center">Hạn VIP</th>
                  <th className="px-4 py-3 text-center">Lượt dùng hôm nay</th>
                  <th className="px-4 py-3 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-800">{user.name}</div>
                      <div className="text-xs text-gray-400">{user.email}</div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${roleConfig[user.role]?.bg || 'bg-gray-100'}`}>
                        {roleConfig[user.role]?.label || user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-xs text-gray-600">
                      {user.role === 'vip' ? (
                        <span className="text-yellow-700 font-medium">{formatVipExpiry(user)}</span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-gray-600">
                        {user.trialDate === new Date().toDateString() ? (user.trialCount || 0) : 0}/3
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => { setSelectedUser(user); setShowVipModal(true); }}
                          className="px-2.5 py-1 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border border-yellow-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                        >
                          <i className="fa-solid fa-crown text-xs"></i> Kích hoạt VIP
                        </button>
                        {user.role === 'vip' && (
                          <button
                            onClick={() => handleRevokeVip(user)}
                            className="px-2.5 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 rounded-lg text-xs font-semibold transition-colors"
                          >
                            Thu hồi
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteUser(user)}
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <i className="fa-solid fa-trash text-xs"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Contact Info */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 text-sm">
        <p className="font-semibold text-blue-800 mb-1">📞 Thông tin liên hệ Admin:</p>
        <p className="text-blue-600">Thầy Đinh Thành | Tel/Zalo: <strong>0915213717</strong></p>
        <p className="text-xs text-blue-400 mt-1">Bản quyền © 2024 EduExam Pro - Đinh Thành. All rights reserved.</p>
      </div>

      {/* VIP Activation Modal */}
      {showVipModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-fade-in">
            <div className="text-center mb-5">
              <div className="w-14 h-14 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-yellow-200">
                <i className="fa-solid fa-crown text-yellow-500 text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-800">Kích hoạt VIP</h3>
              <p className="text-sm text-gray-500 mt-1">Cho: <strong>{selectedUser.name}</strong></p>
            </div>

            <div className="space-y-2 mb-5">
              {([
                { value: '1year', label: '1 Năm', icon: '📅' },
                { value: '2years', label: '2 Năm', icon: '📆' },
                { value: '3years', label: '3 Năm', icon: '🗓️' },
                { value: 'permanent', label: 'Vĩnh Viễn', icon: '♾️' },
              ] as { value: VipDuration; label: string; icon: string }[]).map(opt => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${vipDuration === opt.value ? 'border-yellow-400 bg-yellow-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <input type="radio" name="vipDur" value={opt.value} checked={vipDuration === opt.value} onChange={() => setVipDuration(opt.value)} className="accent-yellow-500" />
                  <span className="text-lg">{opt.icon}</span>
                  <span className={`font-semibold text-sm ${vipDuration === opt.value ? 'text-yellow-700' : 'text-gray-700'}`}>{opt.label}</span>
                  {opt.value === 'permanent' && <span className="ml-auto text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold">BEST</span>}
                </label>
              ))}
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setShowVipModal(false); setSelectedUser(null); }} className="flex-1 py-2.5 border border-gray-300 text-gray-600 rounded-xl font-semibold text-sm hover:bg-gray-50">
                Hủy
              </button>
              <button onClick={handleActivateVip} className="flex-1 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-xl font-bold text-sm hover:opacity-90 flex items-center justify-center gap-2">
                <i className="fa-solid fa-crown"></i> Kích hoạt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
