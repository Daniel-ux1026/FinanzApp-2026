import { useState, useEffect, useCallback } from 'react';
import { fetchTodosGastos, eliminarGasto, getCardMeta, exportExpensesCSV } from '../services/api';
import { toast } from 'react-hot-toast';
import { HiCreditCard, HiFilter, HiTrash, HiDownload, HiSearch } from 'react-icons/hi';

const categoryBadge = {
  Necesidades:
    'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
  Deseos:
    'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
  Ahorro:
    'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
};

function ExpenseList({ usuarioId = 1, onExpenseChanged }) {
  const [gastos, setGastos] = useState([]);
  const [filteredGastos, setFilteredGastos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const loadGastos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchTodosGastos(usuarioId);
      const sorted = (data || []).sort(
        (a, b) => new Date(b.fechaGasto) - new Date(a.fechaGasto)
      );
      setGastos(sorted);
      setFilteredGastos(sorted);
    } catch (error) {
      console.error('Error cargando gastos:', error);
    } finally {
      setLoading(false);
    }
  }, [usuarioId]);

  useEffect(() => {
    loadGastos();
  }, [loadGastos]);

  useEffect(() => {
    let list = gastos;
    if (filter !== 'Todos') {
      list = list.filter((g) => g.categoria === filter);
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (g) =>
          (g.descripcion || '').toLowerCase().includes(q) ||
          (g.metodoPago || '').toLowerCase().includes(q) ||
          (g.categoria || '').toLowerCase().includes(q)
      );
    }
    setFilteredGastos(list);
  }, [filter, searchTerm, gastos]);

  const handleDelete = async (id) => {
    try {
      await eliminarGasto(id, usuarioId);
      toast.success('Movimiento eliminado');
      loadGastos();
      if (onExpenseChanged) onExpenseChanged();
    } catch {
      toast.error('No se pudo eliminar el movimiento');
    }
  };

  const totalFiltered = filteredGastos.reduce(
    (acc, g) => acc + Number(g.monto),
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Mis Gastos y Movimientos
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Historial detallado por categoría y medio de pago (Efectivo, BCP, BBVA, Interbank, Yape, SIP, Plin)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <HiSearch className="absolute left-3 top-2.5 text-slate-400 text-base" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar gasto o tarjeta..."
              className="input-field text-sm py-2 pl-9 w-48 sm:w-56"
            />
          </div>
          <HiFilter className="text-slate-500 dark:text-slate-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-field text-sm py-2 font-semibold"
          >
            <option value="Todos">Todos</option>
            <option value="Necesidades">🔵 Necesidades</option>
            <option value="Deseos">🟣 Deseos</option>
            <option value="Ahorro">🟢 Ahorro</option>
          </select>
          <button
            type="button"
            onClick={() => {
              if (filteredGastos.length === 0) {
                toast.error('No hay movimientos para exportar');
                return;
              }
              exportExpensesCSV(filteredGastos, `Cuenta_${usuarioId}`);
              toast.success('Archivo CSV exportado correctamente');
            }}
            className="btn-secondary text-sm py-2 px-3.5 flex items-center gap-1.5"
            title="Descargar historial en Excel / CSV"
          >
            <HiDownload className="text-emerald-500 text-base" />
            CSV
          </button>
        </div>
      </div>

      {/* Summary Card */}
      <div className="card">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Total {filter !== 'Todos' ? `(${filter})` : ''}:{' '}
            <strong>{filteredGastos.length}</strong> movimientos
          </p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white">
            S/ {totalFiltered.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Expense List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card animate-pulse h-16" />
          ))}
        </div>
      ) : filteredGastos.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-slate-700 dark:text-slate-200 font-bold">
            No hay movimientos registrados
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Registra tu primer movimiento desde el Dashboard
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredGastos.map((gasto) => {
            const metodo =
              gasto.metodoPago ||
              (gasto.esTarjetaCredito ? 'BCP' : 'EFECTIVO');
            const isCard = metodo !== 'EFECTIVO' || gasto.esTarjetaCredito;
            const meta = getCardMeta(metodo);

            return (
              <div
                key={gasto.id}
                className="card flex items-center justify-between py-3.5 hover:border-emerald-500/40"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="hidden sm:block">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold">
                      {gasto.fechaGasto}
                    </p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {gasto.descripcion}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full border font-bold ${
                          categoryBadge[gasto.categoria] || ''
                        }`}
                      >
                        {gasto.categoria}
                      </span>
                      <span className="text-xs text-slate-500 sm:hidden">
                        {gasto.fechaGasto}
                      </span>
                      {isCard ? (
                        <span
                          className={`flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full border font-bold ${meta.badgeBg}`}
                        >
                          <HiCreditCard className="text-xs" />
                          {meta.id}
                        </span>
                      ) : (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                          💵 Efectivo
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-4">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                    S/ {Number(gasto.monto).toFixed(2)}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleDelete(gasto.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    title="Eliminar registro"
                  >
                    <HiTrash className="text-base" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;
