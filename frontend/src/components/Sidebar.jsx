import {
  HiHome,
  HiCreditCard,
  HiClipboardCheck,
  HiCash,
  HiUser,
  HiShieldCheck,
  HiLogout,
  HiSun,
  HiMoon,
} from 'react-icons/hi';

function Sidebar({
  activeView,
  onNavigate,
  currentUser,
  onLogout,
  darkMode,
  onToggleTheme,
}) {
  const isAdmin = currentUser?.rol === 'ADMIN';

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HiHome },
    { id: 'gastos', label: 'Mis Gastos', icon: HiCreditCard },
    { id: 'planner', label: 'Planificador', icon: HiClipboardCheck },
    { id: 'cuenta', label: 'Mi Cuenta', icon: HiUser },
    ...(isAdmin
      ? [{ id: 'admin', label: 'Administrador', icon: HiShieldCheck }]
      : []),
  ];

  const initial = currentUser?.nombre?.charAt(0)?.toUpperCase() || 'U';
  const ingreso = Number(currentUser?.ingresoSemanal || 200).toFixed(2);
  const tarjeta = currentUser?.entidadTarjeta || currentUser?.tarjetaPreferida || 'BCP';

  return (
    <aside className="w-64 h-screen bg-white/85 dark:bg-slate-900/80 backdrop-blur-2xl border-r border-slate-200/80 dark:border-white/10 flex flex-col justify-between transition-colors duration-300">
      <div>
        {/* Logo + Theme Switch */}
        <div className="p-5 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <HiCash className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                FinanzApp
              </h1>
              <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                iOS Glass 2026
              </p>
            </div>
          </div>

          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:scale-105 transition-transform"
            title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}
          >
            {darkMode ? (
              <HiSun className="text-amber-400 text-lg" />
            ) : (
              <HiMoon className="text-indigo-600 text-lg" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1.5">
          <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2.5 px-3">
            Navegación
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                }`}
              >
                <Icon
                  className={`text-lg ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Card & Logout */}
      <div className="p-4 border-t border-slate-200/80 dark:border-white/10 space-y-2.5">
        <div
          onClick={() => onNavigate('cuenta')}
          className="ios-subcard cursor-pointer hover:border-emerald-500/40 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-extrabold text-sm shadow-sm flex-shrink-0">
              {initial}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {currentUser?.nombre || 'Usuario'}
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                S/ {ingreso} / sem • {tarjeta}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-2xl text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-colors"
        >
          <HiLogout className="text-sm" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
