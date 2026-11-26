import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { PricingProvider } from './context/PricingContext';
import './styles/index.css';

export default function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <PricingProvider>
          <AppRoutes />
        </PricingProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}
