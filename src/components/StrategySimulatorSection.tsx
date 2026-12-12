import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertCircle, BookmarkCheck, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { SimulationMetrics, StrategyParameters } from '../types/marketlab';

interface StrategySimulatorSectionProps {
  onAnalyzeWithAI: (title: string, summaryText: string) => void;
  isDark: boolean;
}

const DEFAULT_PARAMS: StrategyParameters = {
  productQuality: 7,
  priceIndex: 100,
  promotionIntensity: 10,
  distributionChannels: 'omnicanal',
  adSpendMonthly: 6500,
  adMixDigitalRatio: 70,
};

const CHANNEL_PROFILES: Record<
  StrategyParameters['distributionChannels'],
  { label: string; reachMultiplier: number; commissionPct: number; fixedChannelCost: number; note: string }
> = {
  directo: {
    label: 'Directo (D2C Web/App)',
    reachMultiplier: 0.78,
    commissionPct: 4,
    fixedChannelCost: 1400,
    note: 'Máximo control del margen y datos propios, pero exige mayor inversión publicitaria para atraer tráfico.',
  },
  retail: {
    label: 'Retail Físico Tradicional',
    reachMultiplier: 1.18,
    commissionPct: 28,
    fixedChannelCost: 2600,
    note: 'Alto alcance territorial y visibilidad en góndola, con menor margen por intermediación.',
  },
  marketplace: {
    label: 'Marketplaces Digitales',
    reachMultiplier: 1.08,
    commissionPct: 17,
    fixedChannelCost: 900,
    note: 'Captura demanda con intención de compra inmediata pagando comisión por transacción.',
  },
  omnicanal: {
    label: 'Estrategia Omnicanal Integrada',
    reachMultiplier: 1.32,
    commissionPct: 15,
    fixedChannelCost: 3100,
    note: 'Equilibra presencia física y digital elevando la retención, aunque demanda mayor coordinación operativa.',
  },
};

function runSimulation(p: StrategyParameters): SimulationMetrics {
  const baseUnitPrice = 45;
  const effectiveListPrice = baseUnitPrice * (p.priceIndex / 100);
  const netPriceAfterPromo = effectiveListPrice * (1 - p.promotionIntensity / 100);

  const unitCogs = 11 + p.productQuality * 1.45;
  const channel = CHANNEL_PROFILES[p.distributionChannels];
  const channelFeePerUnit = netPriceAfterPromo * (channel.commissionPct / 100);

  const priceElasticityFactor = Math.pow(100 / p.priceIndex, 1.45);
  const qualityFactor = 0.65 + p.productQuality * 0.085;
  const promoBoost = 1 + (p.promotionIntensity / 100) * 0.9;
  const digitalBalanceBonus = 1 - Math.abs(p.adMixDigitalRatio - 65) * 0.002;
  const adReachFactor = (Math.sqrt(p.adSpendMonthly / 1000) * 0.42 + 0.55) * digitalBalanceBonus;

  const baseMonthlyDemand = 520;
  const month1Demand = Math.round(
    baseMonthlyDemand * priceElasticityFactor * qualityFactor * promoBoost * channel.reachMultiplier * adReachFactor,
  );

  const retentionPct = Math.min(92, Math.max(24, Math.round(32 + p.productQuality * 5.2 - p.promotionIntensity * 0.25)));
  const months = ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'];

  let cumulativeUnits = 0;
  let cumulativeRevenue = 0;
  let cumulativeCost = 0;

  const monthlySeries = months.map((mes, idx) => {
    const retentionCarry = 1 + idx * (retentionPct / 100) * 0.08;
    const demanda = Math.round(month1Demand * retentionCarry);
    const ingresos = Math.round(demanda * netPriceAfterPromo);
    const variableCosts = demanda * (unitCogs + channelFeePerUnit);
    const costos = Math.round(variableCosts + p.adSpendMonthly + channel.fixedChannelCost);
    const utilidad = ingresos - costos;

    cumulativeUnits += demanda;
    cumulativeRevenue += ingresos;
    cumulativeCost += costos;

    return { mes, ingresos, costos, utilidad, demanda };
  });

  const netOperatingProfit = cumulativeRevenue - cumulativeCost;
  const grossUnitMargin = netPriceAfterPromo - unitCogs - channelFeePerUnit;
  const grossMarginPct = netPriceAfterPromo > 0 ? Math.round((grossUnitMargin / netPriceAfterPromo) * 1000) / 10 : 0;
  const totalAdSpend = p.adSpendMonthly * 6;
  const newCustomersApprox = Math.max(1, Math.round(cumulativeUnits * 0.65));
  const cacUsd = Math.round((totalAdSpend / newCustomersApprox) * 10) / 10;
  const roiPct = cumulativeCost > 0 ? Math.round((netOperatingProfit / cumulativeCost) * 1000) / 10 : 0;

  return {
    projectedUnits: cumulativeUnits,
    projectedRevenue: cumulativeRevenue,
    grossMarginPct,
    netOperatingProfit,
    cacUsd,
    estimatedRetentionPct: retentionPct,
    roiPct,
    monthlySeries,
  };
}

export function StrategySimulatorSection({ onAnalyzeWithAI, isDark }: StrategySimulatorSectionProps) {
  const [params, setParams] = useState<StrategyParameters>(DEFAULT_PARAMS);
  const [savedBaseline, setSavedBaseline] = useState<{ params: StrategyParameters; metrics: SimulationMetrics } | null>(
    null,
  );

  const chartColors = {
    grid: isDark ? '#2A1846' : '#F3E8FF',
    axis: isDark ? '#D8B4FE' : '#6B21A8',
    tooltipBg: isDark ? '#160B2B' : '#FFFFFF',
    tooltipBorder: isDark ? '#581C87' : '#E9D5FF',
    tooltipText: isDark ? '#FDF4FF' : '#1E1B4B',
  };

  const metrics = useMemo(() => runSimulation(params), [params]);
  const channelInfo = CHANNEL_PROFILES[params.distributionChannels];

  const handleSaveBaseline = () => {
    setSavedBaseline({ params: { ...params }, metrics });
  };

  const handleReset = () => {
    setParams(DEFAULT_PARAMS);
  };

  const handleAnalyzeSimulation = () => {
    const summary = [
      'NOTA: Estos son resultados de una simulación matemática educativa (no datos financieros reales).',
      `Producto (calidad percibida): ${params.productQuality}/10`,
      `Índice de precio frente al mercado: ${params.priceIndex}% (100% = promedio)`,
      `Intensidad promocional (descuento): ${params.promotionIntensity}%`,
      `Canal de distribución: ${channelInfo.label}`,
      `Presupuesto publicitario mensual: $${params.adSpendMonthly} USD (${params.adMixDigitalRatio}% digital / ${100 - params.adMixDigitalRatio}% tradicional/PR)`,
      `Resultados simulados a 6 meses: ${metrics.projectedUnits} unidades, Ingresos $${metrics.projectedRevenue} USD, Margen bruto ${metrics.grossMarginPct}%, Utilidad operativa $${metrics.netOperatingProfit} USD, CAC estimado $${metrics.cacUsd} USD, Retención estimada ${metrics.estimatedRetentionPct}%, ROI simulado ${metrics.roiPct}%.`,
    ].join('\n');

    onAnalyzeWithAI('Evaluación de Estrategia Comercial Simulada', summary);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
              Simulador de Estrategias Comerciales <span aria-hidden="true">·</span> Modelo de 5 Palancas
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
              Producto, Precio, Promociones, Distribución y Publicidad
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSaveBaseline}
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#160B2B] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-purple-100 hover:bg-purple-50 dark:hover:bg-[#1F103B] whitespace-nowrap shrink-0"
            >
              <BookmarkCheck className="h-4 w-4 text-purple-600 dark:text-pink-400" />
              Fijar Escenario A para comparar
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 dark:border-purple-900/60 bg-white dark:bg-[#130A26] px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-[#1B0F33] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restablecer
            </button>
            <button
              type="button"
              onClick={handleAnalyzeSimulation}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white hover:from-purple-500 hover:to-pink-500 whitespace-nowrap shrink-0"
            >
              Evaluar con IA
            </button>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-pink-300 dark:border-pink-500/35 bg-pink-50/90 dark:bg-pink-950/25 px-4 py-3 text-xs leading-relaxed text-pink-950 dark:text-pink-200">
          <AlertCircle className="h-4 w-4 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold">Identificación de resultados simulados:</strong> Todas las cifras de demanda, ingresos, costos y utilidad mostradas en este módulo provienen de un modelo matemático educativo con fines didácticos. No representan estados financieros reales ni garantizan desempeño comercial.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-6 shadow-xs dark:shadow-none">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
            <SlidersHorizontal className="h-4 w-4 text-purple-600 dark:text-pink-400" />
            Palancas estratégicas ajustables
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="sim-quality" className="font-semibold text-slate-800 dark:text-purple-100">
                1. Producto (Calidad e innovación)
              </label>
              <span className="font-mono font-semibold text-purple-600 dark:text-purple-400 tabular-nums">{params.productQuality} / 10</span>
            </div>
            <input
              id="sim-quality"
              type="range"
              min={1}
              max={10}
              value={params.productQuality}
              onChange={(e) => setParams((p) => ({ ...p, productQuality: Number(e.target.value) }))}
              className="w-full accent-purple-600 dark:accent-purple-500 cursor-pointer"
            />
            <p className="text-xs text-slate-500 dark:text-purple-300/70">
              Mayor calidad mejora la retención orgánica, pero incrementa el costo unitario de producción.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="sim-price" className="font-semibold text-slate-800 dark:text-purple-100">
                2. Precio (Índice frente al promedio = 100%)
              </label>
              <span className="font-mono font-semibold text-pink-600 dark:text-pink-400 tabular-nums">{params.priceIndex}%</span>
            </div>
            <input
              id="sim-price"
              type="range"
              min={70}
              max={150}
              step={5}
              value={params.priceIndex}
              onChange={(e) => setParams((p) => ({ ...p, priceIndex: Number(e.target.value) }))}
              className="w-full accent-pink-600 dark:accent-pink-500 cursor-pointer"
            />
            <p className="text-xs text-slate-500 dark:text-purple-300/70">
              Precios por encima del mercado elevan el margen unitario, pero reducen la demanda según elasticidad.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="sim-promo" className="font-semibold text-slate-800 dark:text-purple-100">
                3. Promociones (Incentivo o descuento)
              </label>
              <span className="font-mono font-semibold text-fuchsia-600 dark:text-fuchsia-400 tabular-nums">{params.promotionIntensity}%</span>
            </div>
            <input
              id="sim-promo"
              type="range"
              min={0}
              max={40}
              step={2}
              value={params.promotionIntensity}
              onChange={(e) => setParams((p) => ({ ...p, promotionIntensity: Number(e.target.value) }))}
              className="w-full accent-fuchsia-600 dark:accent-fuchsia-500 cursor-pointer"
            />
            <p className="text-xs text-slate-500 dark:text-purple-300/70">
              Acelera la conversión a corto plazo, pero erosiona el margen bruto y puede acostumbrar al descuento.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-800 dark:text-purple-100">4. Distribución (Arquitectura de canales)</div>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(CHANNEL_PROFILES) as Array<StrategyParameters['distributionChannels']>).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setParams((p) => ({ ...p, distributionChannels: key }))}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    params.distributionChannels === key
                      ? 'border-pink-500 bg-pink-50 dark:bg-pink-600/20 text-purple-950 dark:text-white'
                      : 'border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] text-slate-700 dark:text-purple-200/80 hover:border-purple-300 dark:hover:border-purple-700'
                  }`}
                >
                  {CHANNEL_PROFILES[key].label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-purple-300/70">{channelInfo.note}</p>
          </div>

          <div className="space-y-4 pt-2 border-t border-purple-200/80 dark:border-purple-900/50">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="sim-ads" className="font-semibold text-slate-800 dark:text-purple-100">
                  5a. Publicidad (Presupuesto mensual)
                </label>
                <span className="font-mono font-semibold text-pink-600 dark:text-pink-400 tabular-nums">
                  ${params.adSpendMonthly.toLocaleString('es-ES')} USD
                </span>
              </div>
              <input
                id="sim-ads"
                type="range"
                min={1000}
                max={25000}
                step={500}
                value={params.adSpendMonthly}
                onChange={(e) => setParams((p) => ({ ...p, adSpendMonthly: Number(e.target.value) }))}
                className="w-full accent-pink-600 dark:accent-pink-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label htmlFor="sim-mix" className="font-semibold text-slate-800 dark:text-purple-100">
                  5b. Mezcla de medios (Digital vs. Marca/PR)
                </label>
                <span className="font-mono text-slate-600 dark:text-purple-200 tabular-nums">
                  {params.adMixDigitalRatio}% Digital / {100 - params.adMixDigitalRatio}% Marca
                </span>
              </div>
              <input
                id="sim-mix"
                type="range"
                min={10}
                max={95}
                step={5}
                value={params.adMixDigitalRatio}
                onChange={(e) => setParams((p) => ({ ...p, adMixDigitalRatio: Number(e.target.value) }))}
                className="w-full accent-purple-600 dark:accent-purple-500 cursor-pointer"
              />
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-4 shadow-xs dark:shadow-none">
              <div className="text-xs text-slate-500 dark:text-purple-300/70">Ingresos simulados (6m)</div>
              <div className="mt-1 font-mono text-xl font-bold text-slate-950 dark:text-white tabular-nums">
                ${metrics.projectedRevenue.toLocaleString('es-ES')}
              </div>
              {savedBaseline && (
                <div className="mt-1 text-xs font-mono text-slate-500 dark:text-purple-300/70 tabular-nums">
                  Esc. A: ${savedBaseline.metrics.projectedRevenue.toLocaleString('es-ES')}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-4 shadow-xs dark:shadow-none">
              <div className="text-xs text-slate-500 dark:text-purple-300/70">Utilidad operativa simulada</div>
              <div
                className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                  metrics.netOperatingProfit >= 0 ? 'text-fuchsia-600 dark:text-pink-400' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                ${metrics.netOperatingProfit.toLocaleString('es-ES')}
              </div>
              {savedBaseline && (
                <div className="mt-1 text-xs font-mono text-slate-500 dark:text-purple-300/70 tabular-nums">
                  Esc. A: ${savedBaseline.metrics.netOperatingProfit.toLocaleString('es-ES')}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-4 shadow-xs dark:shadow-none">
              <div className="text-xs text-slate-500 dark:text-purple-300/70">Margen bruto unitario</div>
              <div className="mt-1 font-mono text-xl font-bold text-purple-600 dark:text-purple-400 tabular-nums">
                {metrics.grossMarginPct}%
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-purple-300/70 tabular-nums">
                {metrics.projectedUnits.toLocaleString('es-ES')} uds.
              </div>
            </div>

            <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-4 shadow-xs dark:shadow-none">
              <div className="text-xs text-slate-500 dark:text-purple-300/70">CAC estimado (simulado)</div>
              <div className="mt-1 font-mono text-xl font-bold text-slate-950 dark:text-white tabular-nums">${metrics.cacUsd}</div>
            </div>

            <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-4 shadow-xs dark:shadow-none">
              <div className="text-xs text-slate-500 dark:text-purple-300/70">Retención estimada</div>
              <div className="mt-1 font-mono text-xl font-bold text-pink-600 dark:text-pink-400 tabular-nums">
                {metrics.estimatedRetentionPct}%
              </div>
            </div>

            <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-4 shadow-xs dark:shadow-none">
              <div className="text-xs text-slate-500 dark:text-purple-300/70">ROI simulado</div>
              <div
                className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                  metrics.roiPct >= 0 ? 'text-purple-600 dark:text-purple-300' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {metrics.roiPct}%
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Curva de Evolución Simulada a 6 Meses
                </h3>
                <p className="text-xs text-slate-500 dark:text-purple-300/70">
                  Comparación mensual entre ingresos brutos, costos totales y utilidad operativa simulada.
                </p>
              </div>
              <span className="text-xs font-medium text-pink-700 dark:text-pink-300">Proyección Simulada</span>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.monthlySeries}>
                  <defs>
                    <linearGradient id="sim-rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9333EA" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#9333EA" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="sim-prof" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EC4899" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="mes" stroke={chartColors.axis} fontSize={12} />
                  <YAxis stroke={chartColors.axis} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltipBg,
                      borderColor: chartColors.tooltipBorder,
                      color: chartColors.tooltipText,
                      borderRadius: 8,
                    }}
                    formatter={(val: unknown) => [`$${Number(val).toLocaleString('es-ES')} USD`, undefined]}
                  />
                  <Area
                    type="monotone"
                    dataKey="ingresos"
                    name="Ingresos simulados"
                    stroke="#9333EA"
                    fill="url(#sim-rev)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="costos"
                    name="Costos totales"
                    stroke="#C026D3"
                    fill="transparent"
                    strokeDasharray="4 4"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="utilidad"
                    name="Utilidad simulada"
                    stroke="#EC4899"
                    fill="url(#sim-prof)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {savedBaseline && (
            <div className="rounded-xl border border-purple-200 dark:border-purple-500/30 bg-purple-50/70 dark:bg-[#0F081F] p-5 text-xs space-y-2">
              <div className="font-semibold text-slate-950 dark:text-white">
                Comparativa directa: Escenario A guardado vs. Configuración actual
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-700 dark:text-purple-200 tabular-nums">
                <div>
                  Diferencia ingresos:{' '}
                  <strong className="text-slate-950 dark:text-white">
                    {(metrics.projectedRevenue - savedBaseline.metrics.projectedRevenue >= 0 ? '+' : '') +
                      (metrics.projectedRevenue - savedBaseline.metrics.projectedRevenue).toLocaleString('es-ES')}{' '}
                    USD
                  </strong>
                </div>
                <div>
                  Diferencia utilidad:{' '}
                  <strong className="text-slate-950 dark:text-white">
                    {(metrics.netOperatingProfit - savedBaseline.metrics.netOperatingProfit >= 0 ? '+' : '') +
                      (metrics.netOperatingProfit - savedBaseline.metrics.netOperatingProfit).toLocaleString('es-ES')}{' '}
                    USD
                  </strong>
                </div>
                <div>
                  Cambio en margen:{' '}
                  <strong className="text-slate-950 dark:text-white">
                    {(metrics.grossMarginPct - savedBaseline.metrics.grossMarginPct >= 0 ? '+' : '') +
                      (metrics.grossMarginPct - savedBaseline.metrics.grossMarginPct).toFixed(1)}
                    %
                  </strong>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
