import { useState, useEffect } from 'react';
import {
  fetchAdminUsuarios,
  crearUsuarioAdmin,
  editarUsuarioAdmin,
  eliminarUsuarioAdmin,
  CARDS_CATALOG,
  getCardMeta,
} from '../services/api';
import { toast } from 'react-hot-toast';
import {
  HiShieldCheck,
  HiUserAdd,
  HiPencil,
  HiTrash,
  HiSearch,
  HiUsers,
  HiCash,
  HiCreditCard,
  HiEye,
  HiX,
  HiCheckCircle,
} from 'react-icons/hi';

function AdminPanel({ currentUser, onImpersonateUser }) {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [creating, setCreating] = useState(false);

  const [newAccount, setNewAccount] = useState({
    nombre: '',
    email: '',
    password: '123456',
    telefono: '',
    ingresoSemanal: '300',
    montoAhorroSemanal: '60',
    tarjetaPreferida: 'BCP',
  });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminUsuarios();
      setUsuarios(data);
    } catch {
      toast.error('Error al cargar las cuentas de usuario');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = usuarios.filter(
    (u) =>
      u.nombre?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      (u.tarjetaPreferida || u.entidadTarjeta || '')
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const totalIngresos = usuarios.reduce(
    (acc, u) => acc + Number(u.ingresoSemanal || 0),
    0
  );
  const totalAhorros = usuarios.reduce(
    (acc, u) => acc + Number(u.montoAhorroSemanal || 0),
    0
  );
  const totalDeuda = usuarios.reduce(
    (acc, u) => acc + Number(u.lineaUtilizada || 0),
    0
  );

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newAccount.nombre.trim() || !newAccount.email.trim()) {
      toast.error('Ingresa nombre y correo para la nueva cuenta');
      return;
    }
    try {
      await crearUsuarioAdmin({
        ...newAccount,
        ingresoSemanal: parseFloat(newAccount.ingresoSemanal) || 200,
        montoAhorroSemanal: parseFloat(newAccount.montoAhorroSemanal) || 40,
      });
      toast.success('Cuenta creada exitosamente por el Administrador');
      setCreating(false);
      setNewAccount({
        nombre: '',
        email: '',
        password: '123456',
        telefono: '',
        ingresoSemanal: '300',
        montoAhorroSemanal: '60',
        tarjetaPreferida: 'BCP',
      });
      loadUsers();
    } catch (err) {
      toast.error(err.message || 'No se pudo crear el usuario');
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      const payload = {
        nombre: editingUser.nombre,
        email: editingUser.email,
        telefono: editingUser.telefono || '',
        rol: editingUser.rol || 'USER',
        activo: Boolean(editingUser.activo),
        ingresoSemanal: parseFloat(editingUser.ingresoSemanal) || 200,
        montoAhorroSemanal: parseFloat(editingUser.montoAhorroSemanal) || 40,
        montoAhorroFijo: parseFloat(editingUser.montoAhorroSemanal) || 40,
        tarjetaPreferida: editingUser.entidadTarjeta || editingUser.tarjetaPreferida || 'BCP',
        entidadTarjeta: editingUser.entidadTarjeta || editingUser.tarjetaPreferida || 'BCP',
        nombreTarjeta: editingUser.nombreTarjeta,
        diaCierre: Number(editingUser.diaCierre || 20),
        diaPago: Number(editingUser.diaPago || 10),
        lineaUtilizada: parseFloat(editingUser.lineaUtilizada) || 0,
        cashbackAcumulado: parseFloat(editingUser.cashbackAcumulado) || 0,
      };
      if (editingUser.nuevaPassword && editingUser.nuevaPassword.trim()) {
        payload.nuevaPassword = editingUser.nuevaPassword.trim();
      }
      await editarUsuarioAdmin(editingUser.id, payload);
      toast.success(`Cuenta de ${editingUser.nombre} actualizada`);
      setEditingUser(null);
      loadUsers();
    } catch (err) {
      toast.error(err.message || 'No se pudo actualizar la cuenta');
    }
  };

  const handleToggleActive = async (user) => {
    try {
      await editarUsuarioAdmin(user.id, { activo: !user.activo });
      toast.success(
        `Cuenta de ${user.nombre} ${!user.activo ? 'activada' : 'desactivada'}`
      );
      loadUsers();
    } catch {
      toast.error('Error al cambiar estado de la cuenta');
    }
  };

  const handleDeleteUser = async (user) => {
    if (Number(user.id) === Number(currentUser?.id)) {
      toast.error('No puedes eliminar tu propia sesión activa');
      return;
    }
    try {
      await eliminarUsuarioAdmin(user.id);
      toast.success(`Cuenta de ${user.nombre} eliminada`);
      loadUsers();
    } catch {
      toast.error('Error al eliminar usuario');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold mb-2">
            <HiShieldCheck className="text-sm" />
            CENTRO DE CONTROL TOTAL • ADMINISTRADOR
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Gestión Global de Cuentas y Finanzas
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Administra usuarios, ingresos, metas de ahorro, tarjetas (BCP, BBVA, Interbank, Yape, SIP, Plin) y accesos
          </p>
        </div>

        <button
          onClick={() => setCreating(true)}
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
        >
          <HiUserAdd className="text-lg" />
          Nueva Cuenta
        </button>
      </div>

      {/* Global Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Cuentas
            </span>
            <HiUsers className="text-indigo-500 text-xl" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {usuarios.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {usuarios.filter((u) => u.activo !== false).length} activas
          </p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Ingresos Sem. Totales
            </span>
            <HiCash className="text-emerald-500 text-xl" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">
            S/ {totalIngresos.toFixed(2)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Suma de todas las cuentas
          </p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Ahorro Sem. Programado
            </span>
            <HiCheckCircle className="text-teal-500 text-xl" />
          </div>
          <p className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 mt-2">
            S/ {totalAhorros.toFixed(2)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Metas personalizadas
          </p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Deuda Total Tarjetas
            </span>
            <HiCreditCard className="text-amber-500 text-xl" />
          </div>
          <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-2">
            S/ {totalDeuda.toFixed(2)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Ciclo vigente
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card py-4">
        <div className="relative">
          <HiSearch className="absolute left-4 top-3.5 text-slate-400 text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cuenta por nombre, correo o entidad (BCP, BBVA, Interbank, Yape, SIP, Plin)..."
            className="input-field w-full pl-11"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="space-y-3">
        {loading ? (
          <div className="card text-center py-12 text-slate-500 dark:text-slate-400">
            Cargando cuentas registradas...
          </div>
        ) : (
          filteredUsers.map((u) => {
            const cardMeta = getCardMeta(u.entidadTarjeta || u.tarjetaPreferida);
            return (
              <div
                key={u.id}
                className="card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 hover:border-emerald-500/40"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-extrabold text-lg flex-shrink-0 shadow-md">
                    {u.nombre?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {u.nombre}
                      </h4>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          u.rol === 'ADMIN'
                            ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30'
                            : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30'
                        }`}
                      >
                        {u.rol || 'USER'}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${cardMeta.badgeBg}`}
                      >
                        {cardMeta.icon} {cardMeta.id}
                      </span>
                      {u.activo === false && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30">
                          Suspendido
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {u.email} {u.telefono ? `• Tel: ${u.telefono}` : ''}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                      <span className="ios-subcard px-2.5 py-1 font-semibold text-slate-700 dark:text-slate-200">
                        Ingreso Sem: <strong>S/ {Number(u.ingresoSemanal || 200).toFixed(2)}</strong>
                      </span>
                      <span className="ios-subcard px-2.5 py-1 font-semibold text-emerald-600 dark:text-emerald-400">
                        Meta Ahorro: <strong>S/ {Number(u.montoAhorroSemanal || 40).toFixed(2)}</strong>
                      </span>
                      <span className="ios-subcard px-2.5 py-1 font-semibold text-amber-600 dark:text-amber-400">
                        Deuda {cardMeta.id}: <strong>S/ {Number(u.lineaUtilizada || 0).toFixed(2)}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Admin Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200 dark:border-white/10">
                  {onImpersonateUser && (
                    <button
                      type="button"
                      onClick={() => onImpersonateUser(u)}
                      className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                      title="Ver y gestionar el Dashboard de esta cuenta"
                    >
                      <HiEye className="text-emerald-500 text-base" />
                      Inspeccionar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setEditingUser({
                        ...u,
                        entidadTarjeta: u.entidadTarjeta || u.tarjetaPreferida || 'BCP',
                        nuevaPassword: '',
                      })
                    }
                    className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                  >
                    <HiPencil className="text-indigo-500 text-base" />
                    Editar Todo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleActive(u)}
                    className="btn-secondary text-xs py-2 px-3"
                  >
                    {u.activo === false ? 'Activar' : 'Suspender'}
                  </button>
                  {Number(u.id) !== Number(currentUser?.id) && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(u)}
                      className="p-2 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 transition-colors"
                      title="Eliminar Cuenta"
                    >
                      <HiTrash className="text-base" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Create New Account */}
      {creating && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="card w-full max-w-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Crear Nueva Cuenta de Usuario
              </h3>
              <button
                onClick={() => setCreating(false)}
                className="ios-subcard p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <HiX />
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Nombre
                  </label>
                  <input
                    type="text"
                    value={newAccount.nombre}
                    onChange={(e) => setNewAccount({ ...newAccount, nombre: e.target.value })}
                    className="input-field w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Correo
                  </label>
                  <input
                    type="email"
                    value={newAccount.email}
                    onChange={(e) => setNewAccount({ ...newAccount, email: e.target.value })}
                    className="input-field w-full text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Contraseña Inicial
                  </label>
                  <input
                    type="text"
                    value={newAccount.password}
                    onChange={(e) => setNewAccount({ ...newAccount, password: e.target.value })}
                    className="input-field w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Tarjeta / Billetera
                  </label>
                  <select
                    value={newAccount.tarjetaPreferida}
                    onChange={(e) =>
                      setNewAccount({ ...newAccount, tarjetaPreferida: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  >
                    {CARDS_CATALOG.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.id} — {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Ingreso Semanal (S/)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={newAccount.ingresoSemanal}
                    onChange={(e) =>
                      setNewAccount({ ...newAccount, ingresoSemanal: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Ahorro Semanal (S/)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={newAccount.montoAhorroSemanal}
                    onChange={(e) =>
                      setNewAccount({ ...newAccount, montoAhorroSemanal: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setCreating(false)}
                  className="btn-secondary text-sm"
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary text-sm">
                  Crear Cuenta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Any User Account */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="card w-full max-w-xl space-y-4 my-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Control de Cuenta: {editingUser.nombre}
              </h3>
              <button
                onClick={() => setEditingUser(null)}
                className="ios-subcard p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <HiX />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={editingUser.nombre}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, nombre: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, email: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Rol del Sistema
                  </label>
                  <select
                    value={editingUser.rol || 'USER'}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, rol: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  >
                    <option value="USER">USER (Estándar)</option>
                    <option value="ADMIN">ADMIN (Control Total)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Tarjeta / Billetera
                  </label>
                  <select
                    value={editingUser.entidadTarjeta || 'BCP'}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, entidadTarjeta: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  >
                    {CARDS_CATALOG.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.id}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Nueva Contraseña (Opcional)
                  </label>
                  <input
                    type="text"
                    value={editingUser.nuevaPassword || ''}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, nuevaPassword: e.target.value })
                    }
                    placeholder="Sin cambios"
                    className="input-field w-full text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Ingreso Semanal (S/)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingUser.ingresoSemanal}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, ingresoSemanal: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                    Meta Ahorro Sem. (S/)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingUser.montoAhorroSemanal}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        montoAhorroSemanal: e.target.value,
                      })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1">
                    Deuda Tarjeta (S/)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingUser.lineaUtilizada}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, lineaUtilizada: e.target.value })
                    }
                    className="input-field w-full text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="btn-secondary text-sm"
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary text-sm">
                  Guardar Cambios de Cuenta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
