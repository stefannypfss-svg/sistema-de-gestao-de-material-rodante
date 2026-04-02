import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { EquipmentsPage } from './pages/EquipmentsPage';
import { MeasurementsPage } from './pages/MeasurementsPage';
import { MovementsPage } from './pages/MovementsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { UsersPage } from './pages/UsersPage';
import { Loader2 } from 'lucide-react';
import { UserRole } from './types';

const ProtectedRoute = ({ children, moduleId }: { children: React.ReactNode, moduleId: string }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-brand-green" size={40} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  const hasAccess = user.modules?.includes(moduleId);

  if (!hasAccess) {
    const firstModule = user.modules?.[0];
    if (firstModule) {
      const pathMap: { [key: string]: string } = {
        'dashboard': '/',
        'equipments': '/equipamentos',
        'measurements': '/medicoes',
        'movements': '/movimentacoes',
        'reports': '/relatorios',
        'users': '/usuarios',
        'settings': '/configuracoes'
      };
      return <Navigate to={pathMap[firstModule] || '/medicoes'} />;
    }
    return <Navigate to="/login" />;
  }

  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
      
      <Route path="/" element={<ProtectedRoute moduleId="dashboard"><DashboardPage /></ProtectedRoute>} />
      <Route path="/equipamentos" element={<ProtectedRoute moduleId="equipments"><EquipmentsPage /></ProtectedRoute>} />
      <Route path="/medicoes" element={<ProtectedRoute moduleId="measurements"><MeasurementsPage /></ProtectedRoute>} />
      <Route path="/movimentacoes" element={<ProtectedRoute moduleId="movements"><MovementsPage /></ProtectedRoute>} />
      <Route path="/relatorios" element={<ProtectedRoute moduleId="reports"><ReportsPage /></ProtectedRoute>} />
      <Route path="/usuarios" element={<ProtectedRoute moduleId="users"><UsersPage /></ProtectedRoute>} />
      <Route path="/configuracoes" element={<ProtectedRoute moduleId="settings"><SettingsPage /></ProtectedRoute>} />
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <AppRoutes />
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}
