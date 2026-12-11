import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function DonutChart({ dashboardData, darkMode = true }) {
  if (!dashboardData) return null;

  const {
    gastoNecesidades = 0,
    gastoDeseos = 0,
    gastoAhorro = 0,
    presupuestoNecesidades = 100,
    presupuestoDeseos = 60,
    presupuestoAhorro = 40,
  } = dashboardData;

  const totalGastado =
    Number(gastoNecesidades) + Number(gastoDeseos) + Number(gastoAhorro);
  const totalPresupuesto =
    Number(presupuestoNecesidades) +
    Number(presupuestoDeseos) +
    Number(presupuestoAhorro);

  const hasData = totalGastado > 0;

  const data = {
    labels: ['Necesidades', 'Deseos', 'Ahorro'],
    datasets: [
      {
        label: hasData ? 'Gastado' : 'Presupuesto',
        data: hasData
          ? [Number(gastoNecesidades), Number(gastoDeseos), Number(gastoAhorro)]
          : [
              Number(presupuestoNecesidades),
              Number(presupuestoDeseos),
              Number(presupuestoAhorro),
            ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.85)',
          'rgba(168, 85, 247, 0.85)',
          'rgba(16, 185, 129, 0.85)',
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(16, 185, 129, 1)',
        ],
        borderWidth: 2,
        hoverBorderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const textColor = darkMode ? '#f8fafc' : '#0f172a';
  const subTextColor = darkMode ? '#94a3b8' : '#475569';

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '66%',
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          color: textColor,
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 12,
          font: {
            family: 'Plus Jakarta Sans, Inter, sans-serif',
            size: 12,
            weight: '600',
          },
        },
      },
      tooltip: {
        backgroundColor: darkMode ? '#0f172a' : '#ffffff',
        titleColor: textColor,
        bodyColor: subTextColor,
        borderColor: darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)',
        borderWidth: 1,
        cornerRadius: 14,
        padding: 12,
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const budgets = [
              presupuestoNecesidades,
              presupuestoDeseos,
              presupuestoAhorro,
            ];
            const reales = [gastoNecesidades, gastoDeseos, gastoAhorro];
            const real = Number(reales[context.dataIndex] || 0);
            const budget = Number(budgets[context.dataIndex] || 0);
            return `${label}: S/ ${real.toFixed(2)} / S/ ${budget.toFixed(2)}`;
          },
        },
      },
    },
  };

  const centerTextPlugin = {
    id: 'centerText',
    beforeDraw(chart) {
      const { ctx, width, height } = chart;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.font = 'bold 20px Plus Jakarta Sans, Inter, sans-serif';
      ctx.fillStyle = darkMode ? '#f8fafc' : '#0f172a';
      ctx.fillText(`S/ ${totalGastado.toFixed(2)}`, width / 2, height / 2 - 12);

      ctx.font = '600 12px Plus Jakarta Sans, Inter, sans-serif';
      ctx.fillStyle = darkMode ? '#94a3b8' : '#475569';
      ctx.fillText(
        `de S/ ${totalPresupuesto.toFixed(2)}`,
        width / 2,
        height / 2 + 12
      );

      ctx.restore();
    },
  };

  return (
    <div className="card h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Distribución Real vs Meta Semanal
        </h3>
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          {hasData ? 'Gastos Activos' : 'Vista de Presupuesto'}
        </span>
      </div>

      <div className="h-60 sm:h-64">
        <Doughnut
          key={darkMode ? 'dark' : 'light'}
          data={data}
          options={options}
          plugins={[centerTextPlugin]}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
        <div className="ios-subcard p-2.5 border-blue-500/25">
          <p className="text-xs text-blue-600 dark:text-blue-400 font-bold">
            Necesidades
          </p>
          <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
            S/ {Number(gastoNecesidades).toFixed(2)}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Meta: S/ {Number(presupuestoNecesidades).toFixed(2)}
          </p>
        </div>
        <div className="ios-subcard p-2.5 border-purple-500/25">
          <p className="text-xs text-purple-600 dark:text-purple-400 font-bold">
            Deseos
          </p>
          <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
            S/ {Number(gastoDeseos).toFixed(2)}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Meta: S/ {Number(presupuestoDeseos).toFixed(2)}
          </p>
        </div>
        <div className="ios-subcard p-2.5 border-emerald-500/25">
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
            Ahorro
          </p>
          <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
            S/ {Number(gastoAhorro).toFixed(2)}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Meta: S/ {Number(presupuestoAhorro).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default DonutChart;
