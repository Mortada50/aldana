/**
 * src/context/AdminAuthContext.jsx
 * سياق React لإدارة جلسة ومصادقة الأدمن في كل أجزاء التطبيق
 */
import { createContext, useContext, useState, useEffect } from 'react';
import { adminAuthService } from '../services/adminAuthService';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(adminAuthService.getStoredAdmin());
  const [token, setToken] = useState(adminAuthService.getToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initSession() {
      if (adminAuthService.getToken()) {
        const verifiedAdmin = await adminAuthService.verifySession();
        if (verifiedAdmin) {
          setAdmin(verifiedAdmin);
        } else {
          setAdmin(null);
          setToken(null);
        }
      }
      setLoading(false);
    }
    initSession();
  }, []);

  const login = async (email, password) => {
    const res = await adminAuthService.login(email, password);
    setToken(res.token);
    setAdmin(res.admin);
    return res;
  };

  const logout = () => {
    adminAuthService.logout();
    setAdmin(null);
    setToken(null);
  };

  const value = {
    admin,
    token,
    loading,
    isAuthenticated: !!token && !!admin,
    login,
    logout,
  };

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
