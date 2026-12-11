import { useState, useEffect, useRef } from 'react';
import {
  CARDS_CATALOG,
  actualizarUsuarioPerfil,
  pagarTarjeta,
  exportBackupJSON,
  importBackupJSON,
} from '../services/api';
import { toast } from 'react-hot-toast';
import {
  HiUser,
  HiLockClosed,
  HiCash,
  HiCreditCard,
  HiCheckCircle,
  HiRefresh,
  HiSparkles,
  HiDownload,
  HiUpload,
} from 'react-icons/hi';

function AccountProfile({ currentUser, onProfileUpdated }) {
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    ingresoSemanal: '200',
    montoAhorroSemanal: '40',
    porcNecesidades: 50,
    porcDeseos: 30,
    porcAhorro: 20,
    entidadTarjeta: 'BCP',
    nombreTarjeta: 'Tarjeta BCP / iO',
    diaCierre: 20,
    diaPago: 10,
    lineaUtilizada: '0',
    limiteCredito: '1500',
    porcentajeCashback: '1.0',
    cashbackAcumulado: '0',
    passwordActual: '',
    nuevaPassword: '',
    confirmarPassword: '',
  });

  useEffect(() => {
    if (currentUser) {
      setForm({
        nombre: currentUser.nombre || '',
        email: currentUser.email || '',
        telefono: currentUser.telefono || '',
        ingresoSemanal: String(currentUser.ingresoSemanal ?? 200),
        montoAhorroSemanal: String(
          currentUser.montoAhorroSemanal ?? currentUser.montoAhorroFijo ?? 40
        ),
        porcNecesidades: Number(currentUser.porcNecesidades ?? 50),
        porcDeseos: Number(currentUser.porcDeseos ?? 30),
        porcAhorro: Number(currentUser.porcAhorro ?? 20),
        entidadTarjeta:
          currentUser.entidadTarjeta || currentUser.tarjetaPreferida || 'BCP',
        nombreTarjeta: currentUser.nombreTarjeta || 'Tarjeta BCP / iO',
        diaCierre: Number(currentUser.diaCierre ?? 20),
        diaPago: Number(currentUser.diaPago ?? 10),
        lineaUtilizada: String(currentUser.lineaUtilizada ?? 0),
        limiteCredito: String(currentUser.limiteCredito ?? 1500),
        porcentajeCashback: String(currentUser.porcentajeCashback ?? 1.0),
        cashbackAcumulado: String(currentUser.cashbackAcumulado ?? 0),
        passwordActual: '',
        nuevaPassword: '',
        confirmarPassword: '',
      });
    }
  }, [currentUser]);

  const handleIngresoOrAhorroChange = (field, rawVal) => {
    const next = { ...form, [field]: rawVal };
    const ingreso = parseFloat(next.ingresoSemanal) || 0;
    const ahorro = parseFloat(next.montoAhorroSemanal) || 0;
    if (ingreso > 0 && ahorro >= 0) {
      const pAho = Math.min(95, Math.max(0, Math.round((ahorro / ingreso) * 100)));
      const rest = 100 - pAho;
      const pNec = Math.round(rest * 0.625);
      const pDes = rest - pNec;
      next.porcAhorro = pAho;
      next.porcNecesidades = pNec;
      next.porcDeseos = pDes;
    }
    setForm(next);
  };

  const handleSelectCard = (card) => {
    setForm((prev) => ({
      ...prev,
      entidadTarjeta: card.id,
      nombreTarjeta: card.name,
      diaCierre: card.defaultCierre,
      diaPago: card.defaultPago,
      porcentajeCashback: String(card.defaultCashback),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.email.trim()) {
      toast.error('El nombre y correo son obligatorios');
      return;
    }

    if (form.nuevaPassword) {
      if (form.nuevaPassword.length < 4) {
        toast.error('La nueva contraseña debe tener al menos 4 caracteres');
        return;
      }
      if (form.nuevaPassword !== form.confirmarPassword) {
        toast.error('La confirmación de contraseña no coincide');
        return;
      }
    }

    const ingreso = parseFloat(form.ingresoSemanal);
    const ahorro = parseFloat(form.montoAhorroSemanal);
    if (isNaN(ingreso) || ingreso <= 0) {
      toast.error('El ingreso semanal debe ser mayor a 0');
      return;
    }
    if (isNaN(ahorro) || ahorro < 0 || ahorro > ingreso) {
      toast.error('El monto a ahorrar debe estar entre 0 y tu ingreso semanal');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        nombre: form.nombre.trim(),
        email: form.email.trim(),
        telefono: form.telefono.trim(),
        ingresoSemanal: ingreso,
        montoAhorroSemanal: ahorro,
        montoAhorroFijo: ahorro,
        porcNecesidades: Number(form.porcNecesidades),
        porcDeseos: Number(form.porcDeseos),
        porcAhorro: Number(form.porcAhorro),
        tarjetaPreferida: form.entidadTarjeta,
        entidadTarjeta: form.entidadTarjeta,
        nombreTarjeta: form.nombreTarjeta,
        diaCierre: Number(form.diaCierre),
        diaPago: Number(form.diaPago),
        lineaUtilizada: parseFloat(form.lineaUtilizada) || 0,
        limiteCredito: parseFloat(form.limiteCredito) || 1500,
        porcentajeCashback: parseFloat(form.porcentajeCashback) || 1.0,
        cashbackAcumulado: parseFloat(form.cashbackAcumulado) || 0,
      };

      if (form.nuevaPassword) {
        payload.passwordActual = form.passwordActual;
        payload.nuevaPassword = form.nuevaPassword;
      }

      const updated = await actualizarUsuarioPerfil(currentUser.id, payload);
      setForm((prev) => ({
        ...prev,
        passwordActual: '',
        nuevaPassword: '',
        confirmarPassword: '',
      }));
      toast.success('¡Datos de tu cuenta actualizados con éxito!');
      if (onProfileUpdated) onProfileUpdated(updated);
    } catch (err) {
      toast.error(err.message || 'No se pudo actualizar la cuenta');
    } finally {
      setSaving(false);
    }
  };

  const handlePayCardCycle = async () => {
    try {
      await pagarTarjeta(currentUser.id);
      setForm((prev) => ({ ...prev, lineaUtilizada: '0' }));
      toast.success('¡Deuda del ciclo pagada y reiniciada a S/ 0.00!');
      if (onProfileUpdated) {
        const refreshed = await actualizarUsuarioPerfil(currentUser.id, {
          lineaUtilizada: 0,
        });
        onProfileUpdated(refreshed);
      }
    } catch {
      toast.error('No se pudo reiniciar la deuda');
    }
  };

  const ingresoNum = parseFloat(form.ingresoSemanal) || 0;
  const ahorroNum = parseFloat(form.montoAhorroSemanal) || 0;
  const restanteNum = Math.max(0, ingresoNum - ahorroNum);
  const sumND = Number(form.porcNecesidades) + Number(form.porcDeseos);
  const montoNec =
    sumND > 0 ? ((restanteNum * Number(form.porcNecesidades)) / sumND).toFixed(2) : '0.00';
  const montoDes = (restanteNum - parseFloat(montoNec)).toFixed(2);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <HiUser className="text-emerald-500" />
            Mi Cuenta y Configuración Financiera
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Personaliza tus datos, contraseña, meta de ahorro libre y tu tarjeta o billetera favorita
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
          <HiCheckCircle className="text-lg" />
          {saving ? 'Guardando...' : 'Guardar Todos los Cambios'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Datos Personales y Contraseña */}
        <div className="card space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-2">
            <HiUser className="text-emerald-500 text-lg" />
            1. Datos Personales
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Nombre Completo
            </label>
            <input
              type="text"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="input-field w-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Teléfono / Celular
              </label>
              <input
                type="text"
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                placeholder="999 888 777"
                className="input-field w-full"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-white/10 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <HiLockClosed className="text-indigo-500 text-base" />
              Cambiar Contraseña (Opcional)
            </h4>
            <div>
              <input
                type="password"
                value={form.passwordActual}
                onChange={(e) => setForm({ ...form, passwordActual: e.target.value })}
                placeholder="Contraseña actual"
                className="input-field w-full text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="password"
                value={form.nuevaPassword}
                onChange={(e) => setForm({ ...form, nuevaPassword: e.target.value })}
                placeholder="Nueva contraseña"
                className="input-field w-full text-sm"
              />
              <input
                type="password"
                value={form.confirmarPassword}
                onChange={(e) => setForm({ ...form, confirmarPassword: e.target.value })}
                placeholder="Confirmar nueva contraseña"
                className="input-field w-full text-sm"
              />
            </div>
          </div>
        </div>

        {/* 2. Ingreso Semanal y Monto Libre a Ahorrar */}
        <div className="card space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-2">
            <HiCash className="text-emerald-500 text-lg" />
            2. Ingreso y Meta de Ahorro Libre
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="ios-subcard">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Ingreso Semanal (S/)
              </label>
              <input
                type="number"
                step="0.01"
                min="1"
                value={form.ingresoSemanal}
                onChange={(e) => handleIngresoOrAhorroChange('ingresoSemanal', e.target.value)}
                className="input-field w-full text-lg font-bold"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Mensual est.: S/ {(ingresoNum * 4).toFixed(2)}
              </p>
            </div>

            <div className="ios-subcard border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10">
              <label className="block text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1 flex items-center gap-1">
                <HiSparkles /> Monto Semanal a Ahorrar (S/)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.montoAhorroSemanal}
                onChange={(e) =>
                  handleIngresoOrAhorroChange('montoAhorroSemanal', e.target.value)
                }
                className="input-field w-full text-lg font-bold text-emerald-600 dark:text-emerald-400"
              />
              <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">
                Ahorro mensual: S/ {(ahorroNum * 4).toFixed(2)} ({form.porcAhorro}%)
              </p>
            </div>
          </div>

          {/* Quick Preset Amounts for Savings */}
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Atajos rápidos de ahorro semanal:
            </p>
            <div className="flex flex-wrap gap-2">
              {[25, 40, 60, 100, 150, 250, 500].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleIngresoOrAhorroChange('montoAhorroSemanal', String(val))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    Number(form.montoAhorroSemanal) === val
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                      : 'ios-subcard text-slate-700 dark:text-slate-200 hover:border-emerald-500/50'
                  }`}
                >
                  S/ {val}
                </button>
              ))}
            </div>
          </div>

          {/* Live distribution preview */}
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="ios-subcard text-center">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                Necesidades ({form.porcNecesidades}%)
              </p>
              <p className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                S/ {montoNec}
              </p>
            </div>
            <div className="ios-subcard text-center">
              <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                Deseos ({form.porcDeseos}%)
              </p>
              <p className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                S/ {montoDes}
              </p>
            </div>
            <div className="ios-subcard text-center border-emerald-500/30">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Ahorro ({form.porcAhorro}%)
              </p>
              <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                S/ {ahorroNum.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Selección de Tarjeta / Billetera (BCP, BBVA, INTERBANK, YAPE, SIP, PLIN) */}
      <div className="card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-2">
              <HiCreditCard className="text-indigo-500 text-lg" />
              3. Elige tu Tarjeta o Billetera Principal
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Selecciona entre BCP, BBVA, INTERBANK, YAPE, SIP o PLIN y personaliza tus fechas y beneficios
            </p>
          </div>
          <button
            type="button"
            onClick={handlePayCardCycle}
            className="btn-secondary text-xs flex items-center gap-1.5 self-start sm:self-auto"
          >
            <HiRefresh className="text-emerald-500 text-base" />
            Pagar / Reiniciar Deuda del Ciclo (S/ 0.00)
          </button>
        </div>

        {/* Visual Card Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CARDS_CATALOG.map((card) => {
            const selected = form.entidadTarjeta === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectCard(card)}
                className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                  selected
                    ? 'border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-500/15 scale-[1.02]'
                    : 'ios-subcard hover:border-slate-400 dark:hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{card.icon}</span>
                  {selected && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                      Activa
                    </span>
                  )}
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {card.id}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {card.type}
                </p>
              </button>
            );
          })}
        </div>

        {/* Editable Card Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Nombre en Tarjeta
            </label>
            <input
              type="text"
              value={form.nombreTarjeta}
              onChange={(e) => setForm({ ...form, nombreTarjeta: e.target.value })}
              className="input-field w-full text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Día de Cierre (1-28)
            </label>
            <input
              type="number"
              min="1"
              max="28"
              value={form.diaCierre}
              onChange={(e) => setForm({ ...form, diaCierre: e.target.value })}
              className="input-field w-full text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Día de Pago (1-28)
            </label>
            <input
              type="number"
              min="1"
              max="28"
              value={form.diaPago}
              onChange={(e) => setForm({ ...form, diaPago: e.target.value })}
              className="input-field w-full text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Deuda Actual (S/)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.lineaUtilizada}
              onChange={(e) => setForm({ ...form, lineaUtilizada: e.target.value })}
              className="input-field w-full text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              % Cashback / Beneficio
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="20"
              value={form.porcentajeCashback}
              onChange={(e) => setForm({ ...form, porcentajeCashback: e.target.value })}
              className="input-field w-full text-sm"
            />
          </div>
        </div>
      </div>

      {/* 4. Respaldo Portátil de Datos (Windows / macOS / PWA) */}
      <div className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-2">
            <HiDownload className="text-emerald-500 text-lg" />
            4. Respaldo y Migración Portátil (.JSON)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Exporta o restaura tus cuentas, presupuestos y gastos para llevarlos entre Windows 11, macOS y tu celular PWA.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              exportBackupJSON();
              toast.success('Respaldo JSON descargado');
            }}
            className="btn-secondary text-xs flex items-center gap-1.5"
          >
            <HiDownload className="text-emerald-500 text-base" />
            Exportar Respaldo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (ev) => {
                try {
                  const res = importBackupJSON(ev.target.result);
                  toast.success(
                    `Respaldo restaurado: ${res.usersCount} cuentas y ${res.expensesCount} movimientos`
                  );
                  if (onProfileUpdated) onProfileUpdated(currentUser);
                } catch (err) {
                  toast.error(err.message || 'Archivo de respaldo inválido');
                }
              };
              reader.readAsText(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary text-xs flex items-center gap-1.5"
          >
            <HiUpload className="text-indigo-500 text-base" />
            Restaurar Respaldo
          </button>
        </div>
      </div>
    </form>
  );
}

export default AccountProfile;
