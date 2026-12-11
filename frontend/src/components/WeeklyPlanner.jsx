import { useState, useEffect } from 'react';
import { HiCheck, HiPlus, HiTrash, HiClipboardCheck } from 'react-icons/hi';

function WeeklyPlanner({ currentUser, dashboardData, tarjetaData }) {
  const userId = currentUser?.id || 1;
  const storageKey = `weeklyPlanner_user_${userId}`;

  const ahorroMeta = Number(
    dashboardData?.presupuestoAhorro ?? currentUser?.montoAhorroSemanal ?? 40
  ).toFixed(2);
  const necMeta = Number(dashboardData?.presupuestoNecesidades ?? 100).toFixed(2);
  const desMeta = Number(dashboardData?.presupuestoDeseos ?? 60).toFixed(2);
  const entidad =
    tarjetaData?.entidad || currentUser?.tarjetaPreferida || 'BCP';
  const diaCorte = tarjetaData?.diaCorte ?? currentUser?.diaCierre ?? 20;
  const diaPago = tarjetaData?.diaPago ?? currentUser?.diaPago ?? 10;

  const buildDefaultItems = () => [
    { id: 1, text: `💰 Separar S/ ${ahorroMeta} para mi ahorro semanal`, checked: false },
    { id: 2, text: '📊 Revisar movimientos registrados de la semana', checked: false },
    { id: 3, text: `💳 Verificar saldo y cashback de ${entidad}`, checked: false },
    { id: 4, text: `🎯 Mantener gastos de Necesidades bajo S/ ${necMeta}`, checked: false },
    { id: 5, text: `🛍️ Mantener gastos de Deseos bajo S/ ${desMeta}`, checked: false },
    { id: 6, text: `📅 Revisar fecha de cierre de ${entidad} (día ${diaCorte})`, checked: false },
    { id: 7, text: `📅 Revisar fecha límite de pago de ${entidad} (día ${diaPago})`, checked: false },
    { id: 8, text: `✅ Liquidar deuda de ${entidad} a tiempo (Cero intereses)`, checked: false },
  ];

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return buildDefaultItems();
      }
    }
    return buildDefaultItems();
  });
  const [newItem, setNewItem] = useState('');

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const newId = Math.max(0, ...items.map((i) => i.id)) + 1;
    setItems((prev) => [
      ...prev,
      { id: newId, text: newItem.trim(), checked: false },
    ]);
    setNewItem('');
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetChecklist = () => {
    setItems(buildDefaultItems());
  };

  const completedCount = items.filter((i) => i.checked).length;
  const progress = items.length > 0 ? (completedCount / items.length) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <HiClipboardCheck className="text-emerald-500" />
            Planificador Semanal Personalizado
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Recordatorios sincronizados con tu meta de ahorro (S/ {ahorroMeta}) y tu medio ({entidad})
          </p>
        </div>
        <button onClick={resetChecklist} className="btn-secondary text-sm">
          Actualizar / Reiniciar Tareas
        </button>
      </div>

      {/* Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
            Progreso de la Semana
          </span>
          <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
            {completedCount} / {items.length} completadas
          </span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700/60 rounded-full h-3">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className={`card flex items-center justify-between group py-3.5 ${
              item.checked
                ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10'
                : ''
            }`}
          >
            <div className="flex items-center gap-3 flex-1">
              <button
                onClick={() => toggleItem(item.id)}
                className={`w-6 h-6 rounded-xl border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                  item.checked
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-slate-400 dark:border-slate-500 hover:border-emerald-500'
                }`}
              >
                {item.checked && <HiCheck className="text-sm" />}
              </button>
              <span
                className={`text-sm font-medium transition-all duration-200 ${
                  item.checked
                    ? 'line-through text-slate-400 dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
              >
                {item.text}
              </span>
            </div>
            <button
              onClick={() => removeItem(item.id)}
              className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all ml-2"
            >
              <HiTrash className="text-base" />
            </button>
          </div>
        ))}
      </div>

      {/* Add Item */}
      <form onSubmit={addItem} className="card">
        <div className="flex gap-2.5">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Agregar meta o recordatorio personalizado..."
            className="input-field flex-1 text-sm"
          />
          <button
            type="submit"
            className="btn-primary flex items-center gap-1.5 whitespace-nowrap text-sm"
          >
            <HiPlus />
            Agregar
          </button>
        </div>
      </form>
    </div>
  );
}

export default WeeklyPlanner;
