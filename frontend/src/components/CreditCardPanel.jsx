import {
  HiCreditCard,
  HiClock,
  HiCurrencyDollar,
  HiCalendar,
  HiSwitchHorizontal,
} from 'react-icons/hi';
import { CARDS_CATALOG, getCardMeta, actualizarTarjeta } from '../services/api';
import { toast } from 'react-hot-toast';

function CreditCardPanel({ tarjetaData, usuarioId, onCardChanged }) {
  if (!tarjetaData) {
    return (
      <div className="card animate-pulse">
        <div className="h-56 bg-slate-200 dark:bg-slate-800/60 rounded-2xl"></div>
      </div>
    );
  }

  const {
    entidad = 'BCP',
    nombreTarjeta = 'Tarjeta BCP / iO',
    lineaUtilizada = 0,
    porcentajeCashback = 1.0,
    cashbackAcumulado = 0,
    diasParaCierre = 0,
    diasParaPago = 0,
    diaCorte = 20,
    diaPago = 10,
  } = tarjetaData;

  const meta = getCardMeta(entidad);
  const maxDias = 30;
  const progressCierre = Math.max(0, ((maxDias - diasParaCierre) / maxDias) * 100);
  const progressPago = Math.max(0, ((maxDias - diasParaPago) / maxDias) * 100);

  const handleQuickSwitchCard = async (newEntidad) => {
    const newMeta = getCardMeta(newEntidad);
    try {
      await actualizarTarjeta(usuarioId, {
        entidad: newMeta.id,
        nombreTarjeta: newMeta.name,
        diaCorte: newMeta.defaultCierre,
        diaPago: newMeta.defaultPago,
        porcentajeCashback: newMeta.defaultCashback,
      });
      toast.success(`Tarjeta cambiada a ${newMeta.id}`);
      if (onCardChanged) onCardChanged();
    } catch {
      toast.error('No se pudo cambiar la tarjeta');
    }
  };

  return (
    <div className="card space-y-4">
      {/* Selector rápido de tarjeta/billetera */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
          <HiSwitchHorizontal className="text-emerald-500 text-sm" />
          Medio Principal
        </span>
        <div className="flex flex-wrap gap-1">
          {CARDS_CATALOG.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleQuickSwitchCard(c.id)}
              className={`px-2 py-1 rounded-xl text-[11px] font-bold transition-all ${
                entidad === c.id
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {c.id}
            </button>
          ))}
        </div>
      </div>

      {/* iOS 2026 Liquid Glass Physical Card Skin */}
      <div
        className={`rounded-2xl p-4 text-white bg-gradient-to-br ${meta.gradient} shadow-lg relative overflow-hidden`}
      >
        <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/15 blur-xl pointer-events-none" />
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{meta.icon}</span>
            <div>
              <h3 className="text-sm font-extrabold tracking-wide text-white">
                {nombreTarjeta || meta.name}
              </h3>
              <p className="text-[11px] text-white/80 font-medium">{meta.issuer}</p>
            </div>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-white/20 backdrop-blur-md">
            {meta.id}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="bg-black/20 backdrop-blur-md rounded-xl p-2.5 border border-white/15">
            <p className="text-[11px] text-white/80 flex items-center gap-1">
              <HiCurrencyDollar /> Deuda / Uso
            </p>
            <p className="text-lg font-extrabold text-white mt-0.5">
              S/ {Number(lineaUtilizada).toFixed(2)}
            </p>
          </div>
          <div className="bg-black/20 backdrop-blur-md rounded-xl p-2.5 border border-white/15">
            <p className="text-[11px] text-emerald-200 flex items-center gap-1">
              Cashback ({Number(porcentajeCashback || 1).toFixed(1)}%)
            </p>
            <p className="text-lg font-extrabold text-emerald-300 mt-0.5">
              S/ {Number(cashbackAcumulado).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Contadores de Cierre y Pago */}
      <div className="space-y-3 pt-1">
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <HiCalendar className="text-amber-500 text-sm" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Próximo Cierre (día {diaCorte})
              </span>
            </div>
            <span
              className={`text-xs font-bold ${
                diasParaCierre <= 5
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {diasParaCierre} días
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700/60 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                diasParaCierre <= 5
                  ? 'bg-rose-500'
                  : 'bg-gradient-to-r from-amber-500 to-yellow-400'
              }`}
              style={{ width: `${progressCierre}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <HiClock className="text-blue-500 text-sm" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Fecha de Pago (día {diaPago})
              </span>
            </div>
            <span
              className={`text-xs font-bold ${
                diasParaPago <= 5
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-blue-600 dark:text-blue-400'
              }`}
            >
              {diasParaPago} días
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700/60 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                diasParaPago <= 5
                  ? 'bg-rose-500'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-400'
              }`}
              style={{ width: `${progressPago}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreditCardPanel;
