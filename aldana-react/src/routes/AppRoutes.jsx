import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import Home from '../pages/Home';
import About from '../pages/About';
import WebsitePackages from '../pages/WebsitePackages';
import WebsiteBooking from '../pages/WebsiteBooking';
import AppPackages from '../pages/AppPackages';
import StartProject from '../pages/StartProject';
import AISolutions from '../pages/AISolutions';
import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminApplications from '../pages/admin/AdminApplications';
import AdminAIRequests from '../pages/admin/AdminAIRequests';
import AdminStorage from '../pages/admin/AdminStorage';
import AdminPricing from '../pages/admin/AdminPricing';
import ProtectedRoute from '../components/admin/ProtectedRoute';

/**
 * AppRoutes - تعريف جميع مسارات التطبيق
 * تشمل صفحات الموقع العام ولوحة تحكم الإدارة الكاملة بجميع مراحلها
 */
export default function AppRoutes() {
  return (
    <Routes>
      {/* المسارات العامة للموقع */}
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.ABOUT} element={<About />} />
      <Route path={ROUTES.WEBSITE_PACKAGES} element={<WebsitePackages />} />
      <Route path={ROUTES.WEBSITE_BOOKING} element={<WebsiteBooking />} />
      <Route path={ROUTES.APP_PACKAGES} element={<AppPackages />} />
      <Route path={ROUTES.START_PROJECT} element={<StartProject />} />
      <Route path={ROUTES.AI_SOLUTIONS} element={<AISolutions />} />

      {/* مسارات لوحة تحكم الأدمن (المحمية بـ ProtectedRoute) */}
      <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLogin />} />
      <Route
        path={ROUTES.ADMIN_DASHBOARD}
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ADMIN_ORDERS}
        element={
          <ProtectedRoute>
            <AdminOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ADMIN_APPLICATIONS}
        element={
          <ProtectedRoute>
            <AdminApplications />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ADMIN_AI_REQUESTS}
        element={
          <ProtectedRoute>
            <AdminAIRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ADMIN_STORAGE}
        element={
          <ProtectedRoute>
            <AdminStorage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ADMIN_PRICING}
        element={
          <ProtectedRoute>
            <AdminPricing />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
