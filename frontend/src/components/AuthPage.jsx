import { useState } from 'react';
import { loginUser, registerUser, CARDS_CATALOG } from '../services/api';
import { toast } from 'react-hot-toast';
import {
  HiLockClosed,
  HiMail,
  HiUser,
  HiCash,
  HiCreditCard,
  HiSun,
  HiMoon,
  HiShieldCheck,
  HiSparkles,
  HiPhone,
} from 'react-icons/hi';

function AuthPage({ onAuthSuccess, darkMode, onToggleTheme }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);

  const [loginData, setLoginData] = useState({
    email: 'usuario@financeapp.com',
    password: '123456',
  });

  const [regData, setRegData] = useState({
    nombre: '',
    email: '',
    password: '',
    telefono: '',
    ingresoSemanal: '250',
    montoAhorroSemanal: '50',
    tarjetaPreferida: 'BCP',
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error('Ingresa tu correo y contraseña');
      return;
    }
    setLoading(true);
    try {
      const user = await loginUser(loginData.email, loginData.password);
      toast.success(`¡Bienvenido, ${user.nombre}!`);
      onAuthSuccess(user);
    } catch (err) {
      toast.error(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regData.nombre.trim() || !regData.email.trim() || !regData.password) {
      toast.error('Completa tu nombre, correo y contraseña');
      return;
    }
    setLoading(true);
    try {
      const user = await registerUser({
        ...regData,
        ingresoSemanal: parseFloat(regData.ingresoSemanal) || 200,
        montoAhorroSemanal: parseFloat(regData.montoAhorroSemanal) || 40,
      });
      toast.success(`¡Cuenta creada con éxito, ${user.nombre}!`);
      onAuthSuccess(user);
    } catch (err) {
      toast.error(err.message || 'Error al crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  const fillQuickAccess = (type) => {
    if (type === 'user') {
      setLoginData({ email: 'usuario@financeapp.com', password: '123456' });
      setMode('login');
    } else {
      setLoginData({ email: 'admin@financeapp.com', password: 'admin123' });
      setMode('login');
    }
  };

  return (
    <div className="min-h-screen ios-mesh-bg flex flex-col justify-center items-center p-4 sm:p-6 relative">
      {/* Top right theme toggle & PWA badge */}
      <div className="fixed top-5 right-5 flex items-center gap-2.5 z-30">
        <span className="ios-subcard px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          PWA Offline Ready
        </span>
        <button
          onClick={onToggleTheme}
          className="ios-subcard p-2.5 rounded-2xl text-slate-700 dark:text-slate-200 hover:scale-105 transition-transform"
          title={darkMode ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
        >
          {darkMode ? <HiSun className="text-amber-400 text-xl" /> : <HiMoon className="text-indigo-600 text-xl" />}
        </button>
      </div>

      {/* Main iOS 2026 Liquid Glass Container */}
      <div className="w-full max-w-md card relative overflow-hidden">
        {/* Top ambient highlight */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-3 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-emerald-500/30">
            <HiCash className="text-white text-3xl" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            FinanzApp <span className="text-emerald-500">2026</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Plan Financiero Estructurado & Control Multitarjeta
          </p>
        </div>

        {/* iOS Segmented Control */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300/60 dark:border-white/10 mb-6">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 text-sm font-semibold rounded-xl transition-all ${
              mode === 'login'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`py-2 text-sm font-semibold rounded-xl transition-all ${
              mode === 'register'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Crear Cuenta
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                Correo Electrónico
              </label>
              <div className="relative">
                <HiMail className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  placeholder="tu@correo.com"
                  className="input-field w-full pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <HiLockClosed className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="••••••••"
                  className="input-field w-full pl-10"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
              {loading ? 'Ingresando...' : 'Entrar a mi Cuenta'}
            </button>

            {/* Quick Access Pills for Demo User & Admin */}
            <div className="pt-4 border-t border-slate-200 dark:border-white/10">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 text-center mb-2.5">
                Acceso Rápido de Prueba (Cuentas Guardadas)
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => fillQuickAccess('user')}
                  className="ios-subcard flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/50"
                >
                  <HiSparkles className="text-emerald-500 text-base" />
                  Usuario Principal
                </button>
                <button
                  type="button"
                  onClick={() => fillQuickAccess('admin')}
                  className="ios-subcard flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-500/50"
                >
                  <HiShieldCheck className="text-indigo-500 text-base" />
                  Administrador
                </button>
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                Nombre Completo
              </label>
              <div className="relative">
                <HiUser className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                <input
                  type="text"
                  value={regData.nombre}
                  onChange={(e) => setRegData({ ...regData, nombre: e.target.value })}
                  placeholder="Ej. Carlos Mendoza"
                  className="input-field w-full pl-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                  Correo
                </label>
                <div className="relative">
                  <HiMail className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                  <input
                    type="email"
                    value={regData.email}
                    onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className="input-field w-full pl-10 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                  Teléfono
                </label>
                <div className="relative">
                  <HiPhone className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                  <input
                    type="text"
                    value={regData.telefono}
                    onChange={(e) => setRegData({ ...regData, telefono: e.target.value })}
                    placeholder="999 888 777"
                    className="input-field w-full pl-10 text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                Contraseña
              </label>
              <div className="relative">
                <HiLockClosed className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                <input
                  type="password"
                  value={regData.password}
                  onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                  placeholder="Mínimo 4 caracteres"
                  className="input-field w-full pl-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                  Ingreso Semanal (S/)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={regData.ingresoSemanal}
                  onChange={(e) => setRegData({ ...regData, ingresoSemanal: e.target.value })}
                  placeholder="Ej. 350.00"
                  className="input-field w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                  Meta Ahorro Sem. (S/)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={regData.montoAhorroSemanal}
                  onChange={(e) => setRegData({ ...regData, montoAhorroSemanal: e.target.value })}
                  placeholder="Cualquier monto"
                  className="input-field w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                Tarjeta / Billetera Principal
              </label>
              <div className="relative">
                <HiCreditCard className="absolute left-3.5 top-3.5 text-slate-400 text-lg" />
                <select
                  value={regData.tarjetaPreferida}
                  onChange={(e) => setRegData({ ...regData, tarjetaPreferida: e.target.value })}
                  className="input-field w-full pl-10"
                >
                  {CARDS_CATALOG.map((card) => (
                    <option key={card.id} value={card.id}>
                      {card.icon} {card.id} — {card.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
              {loading ? 'Registrando...' : 'Registrar Cuenta y Empezar'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
