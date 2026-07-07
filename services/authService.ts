
import { User, UserRole, VipDuration } from '../types';
import { ADMIN_PASSWORD } from '../constants';

const STORAGE_KEY = 'eduexam_users';
const CURRENT_USER_KEY = 'eduexam_current_user';

// Helper: Simple hash (not cryptographic - for demo)
const simpleHash = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
};

const generateId = (): string =>
  Date.now().toString(36) + Math.random().toString(36).substr(2);

// Get all users
const getUsers = (): User[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// Save users
const saveUsers = (users: User[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

// Initialize admin account
export const initAdminAccount = (): void => {
  const users = getUsers();
  const adminExists = users.find(u => u.role === 'admin');
  if (!adminExists) {
    const admin: User = {
      id: 'admin-001',
      name: 'Đinh Thành',
      email: 'admin@eduexam.vn',
      password: simpleHash(ADMIN_PASSWORD),
      role: 'admin',
      vipExpiry: 'permanent',
      trialCount: 0,
      trialDate: null,
      registeredAt: new Date().toISOString(),
    };
    users.push(admin);
    saveUsers(users);
  }
};

// Register new user (trial)
export const registerUser = (name: string, email: string, password: string): { success: boolean; message: string; user?: User } => {
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return { success: false, message: 'Email này đã được đăng ký. Vui lòng dùng email khác.' };
  }
  if (password.length < 6) {
    return { success: false, message: 'Mật khẩu phải có ít nhất 6 ký tự.' };
  }
  const newUser: User = {
    id: generateId(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: simpleHash(password),
    role: 'trial',
    vipExpiry: null,
    trialCount: 0,
    trialDate: null,
    registeredAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  return { success: true, message: 'Đăng ký thành công!', user: newUser };
};

// Login
export const loginUser = (email: string, password: string): { success: boolean; message: string; user?: User } => {
  // Check admin by password directly
  if (email.toLowerCase() === 'admin' || email.toLowerCase() === 'admin@eduexam.vn') {
    if (password === ADMIN_PASSWORD) {
      const users = getUsers();
      const admin = users.find(u => u.role === 'admin');
      if (admin) {
        localStorage.setItem(CURRENT_USER_KEY, admin.id);
        return { success: true, message: 'Đăng nhập thành công!', user: admin };
      }
    }
  }
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return { success: false, message: 'Email không tồn tại trong hệ thống.' };
  }
  if (user.password !== simpleHash(password) && user.role !== 'admin') {
    return { success: false, message: 'Mật khẩu không đúng. Vui lòng thử lại.' };
  }
  // Admin special case
  if (user.role === 'admin' && password !== ADMIN_PASSWORD) {
    return { success: false, message: 'Mật khẩu Admin không đúng.' };
  }
  localStorage.setItem(CURRENT_USER_KEY, user.id);
  return { success: true, message: 'Đăng nhập thành công!', user };
};

// Logout
export const logoutUser = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Get current user
export const getCurrentUser = (): User | null => {
  const userId = localStorage.getItem(CURRENT_USER_KEY);
  if (!userId) return null;
  const users = getUsers();
  return users.find(u => u.id === userId) || null;
};

// Check VIP expiry
export const isVipActive = (user: User): boolean => {
  if (user.role === 'admin') return true;
  if (user.role !== 'vip') return false;
  if (user.vipExpiry === 'permanent') return true;
  if (!user.vipExpiry) return false;
  return new Date(user.vipExpiry) > new Date();
};

// Check trial limit (3 exams per day)
export const checkTrialLimit = (user: User): { canGenerate: boolean; remaining: number; message: string } => {
  const DAILY_LIMIT = 3;
  const today = new Date().toDateString();
  if (user.trialDate !== today) {
    return { canGenerate: true, remaining: DAILY_LIMIT, message: '' };
  }
  const remaining = DAILY_LIMIT - (user.trialCount || 0);
  if (remaining <= 0) {
    return {
      canGenerate: false,
      remaining: 0,
      message: `Bạn đã dùng hết ${DAILY_LIMIT} lượt tạo đề hôm nay. Liên hệ Admin để nâng cấp VIP.`
    };
  }
  return { canGenerate: true, remaining, message: '' };
};

// Increment trial count
export const incrementTrialCount = (userId: string): void => {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return;
  const today = new Date().toDateString();
  if (users[idx].trialDate !== today) {
    users[idx].trialCount = 1;
    users[idx].trialDate = today;
  } else {
    users[idx].trialCount = (users[idx].trialCount || 0) + 1;
  }
  saveUsers(users);
};

// Admin: Get all users
export const getAllUsers = (): User[] => {
  return getUsers().filter(u => u.role !== 'admin');
};

// Admin: Activate VIP
export const activateVip = (userId: string, duration: VipDuration, adminId: string): { success: boolean; message: string } => {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return { success: false, message: 'Không tìm thấy người dùng.' };

  users[idx].role = 'vip';
  users[idx].activatedBy = adminId;

  if (duration === 'permanent') {
    users[idx].vipExpiry = 'permanent';
  } else {
    const years = duration === '1year' ? 1 : duration === '2years' ? 2 : 3;
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + years);
    users[idx].vipExpiry = expiry.toISOString();
  }
  saveUsers(users);
  return { success: true, message: `Đã kích hoạt VIP thành công cho ${users[idx].name}.` };
};

// Admin: Revoke VIP
export const revokeVip = (userId: string): { success: boolean; message: string } => {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return { success: false, message: 'Không tìm thấy người dùng.' };
  users[idx].role = 'trial';
  users[idx].vipExpiry = null;
  saveUsers(users);
  return { success: true, message: `Đã thu hồi VIP của ${users[idx].name}.` };
};

// Admin: Delete user
export const deleteUser = (userId: string): { success: boolean; message: string } => {
  let users = getUsers();
  const user = users.find(u => u.id === userId);
  if (!user) return { success: false, message: 'Không tìm thấy người dùng.' };
  if (user.role === 'admin') return { success: false, message: 'Không thể xóa tài khoản Admin.' };
  users = users.filter(u => u.id !== userId);
  saveUsers(users);
  return { success: true, message: `Đã xóa tài khoản ${user.name}.` };
};

// Format VIP expiry for display
export const formatVipExpiry = (user: User): string => {
  if (!user.vipExpiry) return 'Chưa kích hoạt';
  if (user.vipExpiry === 'permanent') return 'Vĩnh viễn';
  const expiry = new Date(user.vipExpiry);
  const now = new Date();
  if (expiry < now) return 'Đã hết hạn';
  const days = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return `Còn ${days} ngày (${expiry.toLocaleDateString('vi-VN')})`;
};
