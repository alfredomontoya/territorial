import { Routes, Route, Navigate } from 'react-router-dom';
import { getStoredUser } from './hooks/useAuth';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { PersonasPage } from './pages/Personas/PersonasPage';
import { PersonaFormPage } from './pages/Personas/PersonaFormPage';
import { PersonaDetailPage } from './pages/Personas/PersonaDetailPage';
import { TerrenosPage } from './pages/Terrenos/TerrenosPage';
import { TerrenoFormPage } from './pages/Terrenos/TerrenoFormPage';
import { TerrenoDetailPage } from './pages/Terrenos/TerrenoDetailPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = getStoredUser();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/propietarios" element={<ProtectedRoute><PersonasPage /></ProtectedRoute>} />
      <Route path="/propietarios/nuevo" element={<ProtectedRoute><PersonaFormPage /></ProtectedRoute>} />
      <Route path="/propietarios/:id" element={<ProtectedRoute><PersonaDetailPage /></ProtectedRoute>} />
      <Route path="/propietarios/:id/editar" element={<ProtectedRoute><PersonaFormPage /></ProtectedRoute>} />
      <Route path="/terrenos" element={<ProtectedRoute><TerrenosPage /></ProtectedRoute>} />
      <Route path="/terrenos/nuevo" element={<ProtectedRoute><TerrenoFormPage /></ProtectedRoute>} />
      <Route path="/terrenos/:id" element={<ProtectedRoute><TerrenoDetailPage /></ProtectedRoute>} />
      <Route path="/terrenos/:id/editar" element={<ProtectedRoute><TerrenoFormPage /></ProtectedRoute>} />
      <Route path="/configuracion" element={<ProtectedRoute><div>Configuración</div></ProtectedRoute>} />
      <Route path="/reportes" element={<ProtectedRoute><div>Reportes</div></ProtectedRoute>} />
    </Routes>
  );
}
