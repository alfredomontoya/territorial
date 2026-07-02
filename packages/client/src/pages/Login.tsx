import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogin, getStoredUser } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';

export function Login() {
  const [email, setEmail] = useState('admin@territorial.app');
  const [password, setPassword] = useState('admin123');
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const storedUser = getStoredUser();
  if (storedUser) {
    navigate('/');
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await loginMutation.mutateAsync({ email, password });
      navigate('/');
    } catch {
      // error handled by query
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600">🏛️ Territorial</h1>
          <p className="text-slate-500 mt-2">Registro de Propietarios y Terrenos</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          {loginMutation.isError && (
            <p className="text-sm text-red-500">Credenciales inválidas</p>
          )}

          <Button type="submit" className="w-full" loading={loginMutation.isPending}>
            Iniciar Sesión
          </Button>

          <p className="text-xs text-slate-400 text-center">
            Demo: admin@territorial.app / admin123
          </p>
        </form>
      </div>
    </div>
  );
}
