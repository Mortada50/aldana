import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, LogIn, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { ROUTES } from '../../constants/routes';

/**
 * صفحة تسجيل دخول الأدمن
 * المصدر: مسار /admin/login
 */
export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'تسجيل دخول الإدارة | ALDANA SOFTWARE';
    if (isAuthenticated) {
      navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'فشل تسجيل الدخول، يرجى التحقق من البيانات.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 44px 14px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(137,214,229,.3)',
    background: 'rgba(5,15,28,.75)',
    color: '#fff',
    outline: 'none',
    fontSize: '15px',
    fontFamily: 'inherit',
    transition: '.25s',
  };

  return (
    <div
      className="admin-login-wrap"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 20px',
        position: 'relative',
        background: `
          radial-gradient(circle at 50% 20%, rgba(20,60,95,.45), transparent 60%),
          linear-gradient(180deg, #050d17 0%, #081625 100%)
        `,
        fontFamily: 'Cairo, sans-serif',
      }}
    >
      {/* رابط العودة للموقع */}
      <Link
        to={ROUTES.HOME}
        className="admin-login-back"
        style={{
          position: 'fixed',
          top: '25px',
          right: '30px',
          zIndex: 20,
          color: '#8acbd9',
          textDecoration: 'none',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(15,30,50,.85)',
          border: '1px solid rgba(255,255,255,.15)',
          padding: '8px 16px',
          borderRadius: '20px',
          backdropFilter: 'blur(8px)',
          transition: '.3s',
        }}
      >
        <ArrowRight size={16} />
        <span>العودة للموقع الرئيسي</span>
      </Link>

      <div
        className="admin-login-card"
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'rgba(12,25,40,.85)',
          border: '1px solid rgba(137,214,229,.35)',
          borderRadius: '24px',
          padding: '40px 32px',
          boxShadow: '0 20px 50px rgba(0,0,0,.5), 0 0 30px rgba(81,195,220,.12)',
          backdropFilter: 'blur(16px)',
          textAlign: 'right',
        }}
      >
        {/* الشعار والعنوان */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <img
            src="/assets/logo.png"
            alt="ALDANA"
            style={{ width: '160px', height: 'auto', margin: '0 auto 16px', display: 'block' }}
          />
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '20px',
              background: 'rgba(94,228,250,.1)',
              border: '1px solid rgba(94,228,250,.25)',
              color: '#5ee4fa',
              fontSize: '12px',
              marginBottom: '10px',
            }}
          >
            <ShieldCheck size={14} />
            <span>بوابة الإدارة المركزية</span>
          </div>
          <h1 style={{ fontSize: '26px', color: '#fff', fontWeight: 700, margin: '4px 0' }}>
            تسجيل الدخول
          </h1>
          <p style={{ color: '#9ba9b8', fontSize: '14px' }}>
            أدخل بيانات حسابك للوصول إلى لوحة التحكم
          </p>
        </div>

        {/* رسالة الخطأ */}
        {errorMsg && (
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'rgba(255,80,80,.12)',
              border: '1px solid rgba(255,80,80,.4)',
              color: '#ff9090',
              fontSize: '13px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* البريد الإلكتروني */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#d5e0eb' }}>
              البريد الإلكتروني
            </label>
            <div style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '15px',
                  transform: 'translateY(-50%)',
                  color: '#6c889a',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Mail size={18} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@aldana.sa"
                style={inputStyle}
                autoComplete="email"
                dir="ltr"
              />
            </div>
          </div>

          {/* كلمة المرور */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#d5e0eb' }}>
              كلمة المرور
            </label>
            <div style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '15px',
                  transform: 'translateY(-50%)',
                  color: '#6c889a',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Lock size={18} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ ...inputStyle, paddingLeft: '44px' }}
                autoComplete="current-password"
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '14px',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#6c889a',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                }}
                aria-label="تبديل إظهار كلمة المرور"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* زر الدخول */}
          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              padding: '14px',
              marginTop: '8px',
              borderRadius: '13px',
              border: 'none',
              background: 'linear-gradient(100deg, #09889b, #1bb0c4)',
              color: '#071624',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: submitting ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              boxShadow: '0 4px 18px rgba(27,176,196,.35)',
              transition: '.3s',
              opacity: submitting ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              if (!submitting) e.currentTarget.style.filter = 'brightness(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = 'none';
            }}
          >
            {submitting ? (
              <span>جاري تسجيل الدخول...</span>
            ) : (
              <>
                <LogIn size={18} />
                <span>دخول لوحة التحكم</span>
              </>
            )}
          </button>
        </form>
      </div>

      <style>{`
        input:focus {
          border-color: #5ee4fa !important;
          box-shadow: 0 0 14px rgba(94,228,250,.25) !important;
        }
        @media (max-width: 600px) {
          .admin-login-wrap {
            padding: 82px 16px 28px !important;
            align-items: flex-start !important;
          }
          .admin-login-back {
            top: 16px !important;
            right: 16px !important;
            font-size: 13px !important;
            padding: 7px 14px !important;
          }
          .admin-login-card {
            padding: 28px 20px !important;
            border-radius: 18px !important;
          }
        }
      `}</style>
    </div>
  );
}
