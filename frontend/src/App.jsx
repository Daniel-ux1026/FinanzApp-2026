import { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExpenseList from './components/ExpenseList';
import WeeklyPlanner from './components/WeeklyPlanner';
import AccountProfile from './components/AccountProfile';
import AdminPanel from './components/AdminPanel';
import AuthPage from './components/AuthPage';
import Chatbot from './components/Chatbot';
import {
  fetchDashboard,
  fetchTarjetaIo,
  fetchUsuarioPerfil,
  getSavedSession,
  saveSession,
} from './services/api';
import {
  HiMenu,
  HiX,
  HiWifi,
  HiStatusOffline,
  HiShieldCheck,
  HiArrowLeft,
  HiDownload,
} from 'react-icons/hi';

function App() {
  const [currentUser, setCurrentUser] = useState(() => getSavedSession());
  const [impersonatedUser, setImpersonatedUser] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [tarjetaData, setTarjetaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const isDesktopApp =
    typeof window !== 'undefined' &&
    (window.location.protocol === 'file:' || Boolean(window.electronAPI));

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('finanzapp_theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('finanzapp_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('finanzapp_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      toast.success('¡FinanzApp instalada como PWA!');
    }
    setDeferredPrompt(null);
  };

  const effectiveUser = impersonatedUser || currentUser;

  const loadData = useCallback(async () => {
    if (!effectiveUser?.id) return;
    try {
      setLoading(true);
      const [dashboard, tarjeta, perfil] = await Promise.all([
        fetchDashboard(effectiveUser.id),
        fetchTarjetaIo(effectiveUser.id),
        fetchUsuarioPerfil(effectiveUser.id),
      ]);
      setDashboardData(dashboard);
      setTarjetaData(tarjeta);
      if (perfil) {
        if (impersonatedUser) {
          setImpersonatedUser(perfil);
        } else {
          setCurrentUser(perfil);
          saveSession(perfil);
        }
      }
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  }, [effectiveUser?.id, Boolean(impersonatedUser)]);

  useEffect(() => {
    if (effectiveUser?.id) {
      loadData();
    }
  }, [loadData, effectiveUser?.id]);

  const handleGastoRegistered = () => {
    loadData();
    toast.success('¡Movimiento actualizado!');
  };

  const handleProfileUpdated = (updatedUser) => {
    if (impersonatedUser) {
      setImpersonatedUser(updatedUser);
    } else {
      setCurrentUser(updatedUser);
      saveSession(updatedUser);
    }
    loadData();
  };

  const handleLogout = () => {
    saveSession(null);
    setImpersonatedUser(null);
    setCurrentUser(null);
    setActiveView('dashboard');
    toast.success('Sesión cerrada correctamente');
  };

  if (!currentUser) {
    return (
      <>
        <Toaster position="top-right" />
        <AuthPage
          onAuthSuccess={(user) => {
            setCurrentUser(user);
            setActiveView('dashboard');
          }}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(!darkMode)}
        />
      </>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            dashboardData={dashboardData}
            tarjetaData={tarjetaData}
            currentUser={effectiveUser}
            onGastoRegistered={handleGastoRegistered}
            onProfileUpdated={handleProfileUpdated}
            loading={loading}
            darkMode={darkMode}
          />
        );
      case 'gastos':
        return (
          <ExpenseList
            usuarioId={effectiveUser.id}
            onExpenseChanged={loadData}
          />
        );
      case 'planner':
        return (
          <WeeklyPlanner
            currentUser={effectiveUser}
            dashboardData={dashboardData}
            tarjetaData={tarjetaData}
          />
        );
      case 'cuenta':
        return (
          <AccountProfile
            currentUser={effectiveUser}
            onProfileUpdated={handleProfileUpdated}
          />
        );
      case 'admin':
        return (
          <AdminPanel
            currentUser={currentUser}
            onImpersonateUser={(targetUser) => {
              setImpersonatedUser(targetUser);
              setActiveView('dashboard');
              toast.success(`Inspeccionando cuenta de ${targetUser.nombre}`);
            }}
          />
        );
      default:
        return (
          <Dashboard
            dashboardData={dashboardData}
            tarjetaData={tarjetaData}
            currentUser={effectiveUser}
            onGastoRegistered={handleGastoRegistered}
            onProfileUpdated={handleProfileUpdated}
            loading={loading}
            darkMode={darkMode}
          />
        );
    }
  };

  return (
    <div className="min-h-screen ios-mesh-bg flex">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: darkMode ? '#0f172a' : '#ffffff',
            color: darkMode ? '#f8fafc' : '#0f172a',
            border: darkMode
              ? '1px solid rgba(255,255,255,0.12)'
              : '1px solid rgba(15,23,42,0.1)',
            borderRadius: '1rem',
          },
        }}
      />

      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white shadow-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <HiX size={22} /> : <HiMenu size={22} />}
      </button>

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <Sidebar
          activeView={activeView}
          onNavigate={(view) => {
            setActiveView(view);
            setSidebarOpen(false);
          }}
          currentUser={effectiveUser}
          onLogout={handleLogout}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(!darkMode)}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto pt-12 lg:pt-0 space-y-4">
          {/* Top Status Pill Bar (PWA Online/Offline + Admin Impersonation Bar) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {impersonatedUser ? (
              <div className="ios-subcard px-4 py-2 border-indigo-500/40 bg-indigo-500/10 flex items-center gap-3">
                <HiShieldCheck className="text-indigo-500 text-lg" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  Modo Administrador: Viendo cuenta de{' '}
                  <strong className="text-indigo-600 dark:text-indigo-400">
                    {impersonatedUser.nombre}
                  </strong>
                </span>
                <button
                  onClick={() => {
                    setImpersonatedUser(null);
                    setActiveView('admin');
                  }}
                  className="text-xs font-extrabold text-indigo-600 dark:text-indigo-300 hover:underline flex items-center gap-1 ml-2"
                >
                  <HiArrowLeft /> Volver al Panel Admin
                </button>
              </div>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2 ml-auto">
              {deferredPrompt && !isDesktopApp && (
                <button
                  onClick={handleInstallPWA}
                  className="ios-subcard px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 border-indigo-500/30 hover:border-indigo-500 flex items-center gap-1.5"
                >
                  <HiDownload className="text-sm" />
                  Instalar App PWA
                </button>
              )}
              <span
                className={`ios-subcard px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 ${
                  isOnline
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400 border-amber-500/40'
                }`}
              >
                {isOnline ? (
                  <>
                    <HiWifi className="text-sm" />
                    {isDesktopApp ? 'Desktop Portable • En línea' : 'Conectado • PWA Activa'}
                  </>
                ) : (
                  <>
                    <HiStatusOffline className="text-sm" />
                    Modo Sin Internet (Offline)
                  </>
                )}
              </span>
            </div>
          </div>

          {renderView()}
        </div>
      </main>

      <Chatbot currentUser={effectiveUser} />
    </div>
  );
}

export default App;
