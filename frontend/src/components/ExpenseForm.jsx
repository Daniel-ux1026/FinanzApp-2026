import { useState } from 'react';
import { registrarGasto, CARDS_CATALOG } from '../services/api';
import { toast } from 'react-hot-toast';
import { HiPlusCircle, HiCreditCard } from 'react-icons/hi';

function ExpenseForm({
  onGastoRegistered,
  dashboardData,
  usuarioId = 1,
  defaultCard = 'BCP',
}) {
  const [formData, setFormData] = useState({
    descripcion: '',
    monto: '',
    categoria: 'Necesidades',
    fechaGasto: new Date().toISOString().split('T')[0],
    esTarjetaCredito: false,
    metodoPago: 'EFECTIVO',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'metodoPago') {
      const isCardOrWallet = value !== 'EFECTIVO';
      setFormData((prev) => ({
        ...prev,
        metodoPago: value,
        esTarjetaCredito: isCardOrWallet,
      }));
    } else if (name === 'esTarjetaCredito') {
      setFormData((prev) => ({
        ...prev,
        esTarjetaCredito: checked,
        metodoPago: checked ? defaultCard || 'BCP' : 'EFECTIVO',
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.descripcion.trim() || !formData.monto) {
      toast.error('Completa la descripción y el monto');
      return;
    }

    const monto = parseFloat(formData.monto);
    if (isNaN(monto) || monto <= 0) {
      toast.error('El monto debe ser mayor a 0');
      return;
    }

    if (dashboardData) {
      const cat = formData.categoria;
      let disponible = 0;
      if (cat === 'Necesidades')
        disponible = Number(dashboardData.disponibleNecesidades);
      else if (cat === 'Deseos')
        disponible = Number(dashboardData.disponibleDeseos);
      else if (cat === 'Ahorro')
        disponible = Number(dashboardData.disponibleAhorro);

      if (monto > disponible && cat !== 'Ahorro') {
        toast('⚠️ Este gasto supera tu presupuesto semanal de ' + cat, {
          icon: '🚨',
        });
      }
    }

    setLoading(true);
    try {
      await registrarGasto(usuarioId, {
        ...formData,
        monto,
      });
      setFormData({
        descripcion: '',
        monto: '',
        categoria: 'Necesidades',
        fechaGasto: new Date().toISOString().split('T')[0],
        esTarjetaCredito: false,
        metodoPago: 'EFECTIVO',
      });
      if (onGastoRegistered) onGastoRegistered();
    } catch (error) {
      console.error('Error registrando gasto:', error);
      toast.error('Error al registrar el movimiento');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
        <HiPlusCircle className="text-emerald-500 text-lg" />
        Registro Rápido de Gasto o Ahorro
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <input
            type="text"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Descripción (ej. Supermercado, Pasajes, Depósito Ahorro)"
            className="input-field w-full text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            name="monto"
            value={formData.monto}
            onChange={handleChange}
            placeholder="Monto (S/)"
            step="0.01"
            min="0"
            className="input-field text-sm font-bold"
          />
          <select
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            className="input-field text-sm font-semibold"
          >
            <option value="Necesidades">🔵 Necesidades</option>
            <option value="Deseos">🟣 Deseos</option>
            <option value="Ahorro">🟢 Ahorro</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
          <input
            type="date"
            name="fechaGasto"
            value={formData.fechaGasto}
            onChange={handleChange}
            className="input-field text-sm"
          />

          <div className="relative">
            <HiCreditCard className="absolute left-3.5 top-3 text-indigo-500 text-base pointer-events-none" />
            <select
              name="metodoPago"
              value={formData.metodoPago}
              onChange={handleChange}
              className="input-field w-full pl-9 text-sm font-semibold"
            >
              <option value="EFECTIVO">💵 Efectivo / Débito Directo</option>
              {CARDS_CATALOG.map((card) => (
                <option key={card.id} value={card.id}>
                  {card.icon} {card.id} ({card.name})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <HiPlusCircle className="text-lg" />
          {loading ? 'Registrando...' : 'Registrar Movimiento'}
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
