/**
 * src/components/admin/ProtectedRoute.jsx
 * حماية مسارات الأدمن من الدخول غير المصرح به
 */
import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { ROUTES } from '../../constants/routes';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAdminAuth();

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#07111c',
          color: '#5de1fa',
          fontFamily: 'Cairo, sans-serif',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '46px',
            height: '46px',
            border: '3px solid rgba(93,225,250,.2)',
            borderTopColor: '#5de1fa',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
          }}
        />
        <p style={{ fontSize: '15px' }}>جاري التحقق من صلاحيات الدخول...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.ADMIN_LOGIN} replace />;
  }

  return children;
}
