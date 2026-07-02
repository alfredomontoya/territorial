import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './hooks/useTheme';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { AppRoutes } from './routes';
import { getStoredUser } from './hooks/useAuth';

const queryClient = new QueryClient();

export function App() {
  const user = getStoredUser();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeProvider>
          {user ? (
            <DashboardLayout>
              <AppRoutes />
            </DashboardLayout>
          ) : (
            <AppRoutes />
          )}
        </ThemeProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
