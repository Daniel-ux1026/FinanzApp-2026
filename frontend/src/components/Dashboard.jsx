import { useState, useEffect } from 'react';
import DonutChart from './DonutChart';
import CreditCardPanel from './CreditCardPanel';
import ExpenseForm from './ExpenseForm';
import { actualizarUsuarioPerfil } from '../services/api';
import { toast } from 'react-hot-toast';
import {
  HiShieldCheck,
  HiSparkles,
  HiCash,
  HiAdjustments,
  HiCheck,
} from 'react-icons/hi';

function Dashboard({
  dashboardData,
  tarjetaData,
  currentUser,
  onGastoRegistered,
  onProfileUpdated,
  loading,
  darkMode,
}) {
  const [editingQuickBudget, setEditingQuickBudget] = useState(false);
  const [quickIngreso, setQuickIngreso] = useState('200');
  const [quickAhorro, setQuickAhorro] = useState('40');
  const [savingBudget, setSavingBudget] = useState(false);

  useEffect(() => {
    if (dashboardData) {
      setQuickIngreso(String(dashboardData.ingresoSemanal ?? 200));
      setQuickAhorro(
        String(
          dashboardData.montoAhorroPersonalizado ??
            dashboardData.presupuestoAhorro ??
            40
        )
      );
    }
  }, [dashboardData]);

  const handleSaveQuickBudget = async (e) => {
    e.preventDefault();
    const ing = parseFloat(quickIngreso);
    const aho = parseFloat(quickAhorro);
    if (isNaN(ing) || ing <= 0) {
      toast.error('Ingresa un monto de ingreso válido mayor a 0');
      return;
    }
    if (isNaN(aho) || aho < 0 || aho > ing) {
      toast.error('El monto a ahorrar debe estar entre 0 y tu ingreso semanal');
      return;
    }
    setSavingBudget(true);
    try {
      const pAho = Math.min(95, Math.max(0, Math.round((aho / ing) * 100)));
      const rest = 100 - pAho;
      const pNec = Math.round(rest * 0.625);
      const pDes = rest - pNec;
      const updated = await actualizarUsuarioPerfil(currentUser?.id || 1, {
        ingresoSemanal: ing,
        montoAhorroSemanal: aho,
        montoAhorroFijo: aho,
        porcNecesidades: pNec,
        porcDeseos: pDes,
        porcAhorro: pAho,
      });
      toast.success(
        `¡Presupuesto actualizado! Ingreso: S/ ${ing.toFixed(2)} • Meta Ahorro: S/ ${aho.toFixed(2)}`
      );
      setEditingQuickBudget(false);
      if (onProfileUpdated) onProfileUpdated(updated);
    } catch {
      toast.error('No se pudo actualizar el monto');
    } finally {
      setSavingBudget(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card h-32" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card h-80" />
          <div className="card h-80" />
        </div>
      </div>
    );
  }

  const pNec = dashboardData?.porcNecesidades ?? 50;
  const pDes = dashboardData?.porcDeseos ?? 30;
  const pAho = dashboardData?.porcAhorro ?? 20;

  const categories = [
    {
      label: 'Necesidades',
      icon: HiShieldCheck,
      budget: Number(dashboardData?.presupuestoNecesidades || 100),
      spent: Number(dashboardData?.gastoNecesidades || 0),
      available: Number(dashboardData?.disponibleNecesidades || 100),
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-600 dark:text-blue-400',
      badgeBg: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
      barColor: 'bg-blue-500',
      percentage: `${pNec}%`,
    },
    {
      label: 'Deseos',
      icon: HiSparkles,
      budget: Number(dashboardData?.presupuestoDeseos || 60),
      spent: Number(dashboardData?.gastoDeseos || 0),
      available: Number(dashboardData?.disponibleDeseos || 60),
      borderColor: 'border-purple-500/30',
      textColor: 'text-purple-600 dark:text-purple-400',
      badgeBg: 'bg-purple-500/15 text-purple-700 dark:text-purple-300',
      barColor: 'bg-purple-500',
      percentage: `${pDes}%`,
    },
    {
      label: 'Ahorro Programado',
      icon: HiCash,
      budget: Number(dashboardData?.presupuestoAhorro || 40),
      spent: Number(dashboardData?.gastoAhorro || 0),
      available: Number(dashboardData?.disponibleAhorro || 40),
      borderColor: 'border-emerald-500/30',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      badgeBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      barColor: 'bg-emerald-500',
      percentage: `${pAho}%`,
    },
  ];

  const weekRange = dashboardData
    ? `${dashboardData.inicioSemana} al ${dashboardData.finSemana}`
    : 'Semana actual';

  return (
    <div className="space-y-6">
      {/* Header + Quick Editable Savings & Income Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Hola, {currentUser?.nombre?.split(' ')[0] || 'Usuario'} 👋
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Semana: {weekRange} • Ingreso configurado:{' '}
            <strong className="text-slate-900 dark:text-white">
              S/ {Number(dashboardData?.ingresoSemanal || 200).toFixed(2)}
            </strong>{' '}
            • Meta de ahorro:{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              S/ {Number(dashboardData?.presupuestoAhorro || 40).toFixed(2)}
            </strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditingQuickBudget(!editingQuickBudget)}
          className="btn-secondary flex items-center gap-2 text-xs sm:text-sm self-start lg:self-auto"
        >
          <HiAdjustments className="text-emerald-500 text-lg" />
          {editingQuickBudget
            ? 'Cerrar ajuste rápido'
            : 'Cambiar Ingreso o Monto a Ahorrar'}
        </button>
      </div>

      {/* Inline Quick Editor for Custom Income & Savings Goal */}
      {editingQuickBudget && (
        <form
          onSubmit={handleSaveQuickBudget}
          className="card border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-950/20 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Ajuste Libre de Ingreso y Meta de Ahorro Semanal
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Coloca cualquier monto de ingreso o el monto exacto que desees ahorrar esta semana (no estás limitado a S/ 200)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Ingreso Semanal (S/)
              </label>
              <input
                type="number"
                step="0.01"
                min="1"
                value={quickIngreso}
                onChange={(e) => setQuickIngreso(e.target.value)}
                className="input-field w-full font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                Monto que deseas Ahorrar (S/)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={quickAhorro}
                onChange={(e) => setQuickAhorro(e.target.value)}
                className="input-field w-full font-bold text-emerald-600 dark:text-emerald-400"
              />
            </div>
            <button
              type="submit"
              disabled={savingBudget}
              className="btn-primary flex items-center justify-center gap-2 py-2.5"
            >
              <HiCheck className="text-lg" />
              {savingBudget ? 'Aplicando...' : 'Aplicar Nuevo Monto'}
            </button>
          </div>
        </form>
      )}

      {/* Budget Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const progress =
            cat.budget > 0 ? Math.min((cat.spent / cat.budget) * 100, 100) : 0;
          const isOver = cat.spent > cat.budget && cat.label !== 'Ahorro Programado';

          return (
            <div key={cat.label} className={`card border ${cat.borderColor}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl ${cat.badgeBg}`}>
                    <Icon className="text-lg" />
                  </div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {cat.label}
                  </span>
                </div>
                <span
                  className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${cat.badgeBg}`}
                >
                  {cat.percentage}
                </span>
              </div>
              <p
                className={`text-2xl font-extrabold ${
                  isOver
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-900 dark:text-white'
                }`}
              >
                S/ {cat.available.toFixed(2)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Registrado: S/ {cat.spent.toFixed(2)} de S/ {cat.budget.toFixed(2)}
              </p>
              <div className="mt-3 w-full bg-slate-200 dark:bg-slate-700/60 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-700 ${
                    isOver ? 'bg-rose-500' : cat.barColor
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart + Credit Card Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <DonutChart dashboardData={dashboardData} darkMode={darkMode} />
        </div>
        <div className="lg:col-span-2">
          <CreditCardPanel
            tarjetaData={tarjetaData}
            usuarioId={currentUser?.id || 1}
            onCardChanged={onGastoRegistered}
          />
        </div>
      </div>

      {/* Expense Form + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseForm
          onGastoRegistered={onGastoRegistered}
          dashboardData={dashboardData}
          usuarioId={currentUser?.id || 1}
          defaultCard={
            tarjetaData?.entidad || currentUser?.tarjetaPreferida || 'BCP'
          }
        />

        {/* Quick Stats */}
        <div className="card">
          <h3 className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-4">
            Balance Financiero Proyectado
          </h3>
          <div className="space-y-3">
            <div className="ios-subcard flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Ingreso Semanal Configurado
              </span>
              <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                S/ {Number(dashboardData?.ingresoSemanal || 200).toFixed(2)}
              </span>
            </div>
            <div className="ios-subcard flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Ingreso Mensual Estimado (4 sem)
              </span>
              <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                S/ {(Number(dashboardData?.ingresoSemanal || 200) * 4).toFixed(2)}
              </span>
            </div>
            <div className="ios-subcard flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Ahorro Mensual Proyectado
              </span>
              <span className="text-sm font-extrabold text-teal-600 dark:text-teal-400">
                S/ {(Number(dashboardData?.presupuestoAhorro || 40) * 4).toFixed(2)}
              </span>
            </div>
            <div className="ios-subcard flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Total Ejecutado (Esta Semana)
              </span>
              <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
                S/{' '}
                {(
                  Number(dashboardData?.gastoNecesidades || 0) +
                  Number(dashboardData?.gastoDeseos || 0) +
                  Number(dashboardData?.gastoAhorro || 0)
                ).toFixed(2)}
              </span>
            </div>
            <div className="ios-subcard flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Saldo Libre Restante
              </span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                S/{' '}
                {(
                  Number(dashboardData?.disponibleNecesidades || 0) +
                  Number(dashboardData?.disponibleDeseos || 0) +
                  Number(dashboardData?.disponibleAhorro || 0)
                ).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
