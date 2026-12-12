import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Info } from 'lucide-react';
import { CHANNEL_MIX_BENCHMARK, KNOWLEDGE_BENCHMARKS } from '../data/educationalData';
import type { Survey } from '../types/marketlab';

interface KnowledgePanelSectionProps {
  surveys: Survey[];
  isDark: boolean;
}

const PIE_COLORS = ['#9333EA', '#EC4899', '#C026D3', '#A855F7', '#F43F5E'];

export function KnowledgePanelSection({ surveys, isDark }: KnowledgePanelSectionProps) {
  const [segmentFilter, setSegmentFilter] = useState<string>('Todos');

  const chartColors = {
    grid: isDark ? '#2A1846' : '#F3E8FF',
    axis: isDark ? '#D8B4FE' : '#6B21A8',
    tooltipBg: isDark ? '#160B2B' : '#FFFFFF',
    tooltipBorder: isDark ? '#581C87' : '#E9D5FF',
    tooltipText: isDark ? '#FDF4FF' : '#1E1B4B',
  };

  const filteredBenchmarks = useMemo(() => {
    if (segmentFilter === 'Todos') return KNOWLEDGE_BENCHMARKS;
    return KNOWLEDGE_BENCHMARKS.filter((b) => b.segmento === segmentFilter);
  }, [segmentFilter]);

  const surveyTotals = useMemo(() => {
    const totalSurveys = surveys.length;
    const totalResponses = surveys.reduce((acc, s) => acc + s.responses.length, 0);
    const segmentCounts: Record<string, number> = {};
    for (const s of surveys) {
      for (const r of s.responses) {
        const key = r.segment || 'General';
        segmentCounts[key] = (segmentCounts[key] ?? 0) + 1;
      }
    }
    const segmentPie = Object.entries(segmentCounts).map(([name, value]) => ({ name, value }));
    return { totalSurveys, totalResponses, segmentPie };
  }, [surveys]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-purple-200 dark:border-purple-900/50 pb-6">
        <div>
          <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
            Panel de Conocimiento <span aria-hidden="true">·</span> Visualización Dinámica
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Indicadores de segmentación, canales y estudios propios
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="seg-filter" className="text-xs text-slate-600 dark:text-purple-200/75 whitespace-nowrap">
            Filtrar segmento:
          </label>
          <select
            id="seg-filter"
            value={segmentFilter}
            onChange={(e) => setSegmentFilter(e.target.value)}
            className="rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#130A26] px-3 py-2 text-xs text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
          >
            <option value="Todos">Todos los segmentos</option>
            {KNOWLEDGE_BENCHMARKS.map((b) => (
              <option key={b.segmento} value={b.segmento}>
                {b.segmento}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 px-4 py-3 text-xs text-slate-700 dark:text-purple-100/85 shadow-xs dark:shadow-none">
        <Info className="h-4 w-4 text-purple-600 dark:text-pink-400 shrink-0 mt-0.5" />
        <div>
          Los gráficos comparativos de segmentos y mezcla de canales utilizan{' '}
          <strong className="text-slate-950 dark:text-white">datos ilustrativos de ejemplo educativo</strong> para practicar lectura analítica. El bloque de participación por segmento muestra en tiempo real los registros acumulados de tus encuestas activas.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="text-xs text-slate-500 dark:text-purple-300/70">Encuestas en laboratorio</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-950 dark:text-white tabular-nums">
            {surveyTotals.totalSurveys}
          </div>
        </div>
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="text-xs text-slate-500 dark:text-purple-300/70">Respuestas totales analizadas</div>
          <div className="mt-1 font-mono text-2xl font-bold text-purple-600 dark:text-purple-400 tabular-nums">
            {surveyTotals.totalResponses}
          </div>
        </div>
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="text-xs text-slate-500 dark:text-purple-300/70">Retención media (ejemplo)</div>
          <div className="mt-1 font-mono text-2xl font-bold text-pink-600 dark:text-pink-400 tabular-nums">
            {Math.round(
              filteredBenchmarks.reduce((a, b) => a + b.retencionPct, 0) / filteredBenchmarks.length,
            )}
            %
          </div>
        </div>
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="text-xs text-slate-500 dark:text-purple-300/70">Ticket promedio (ejemplo)</div>
          <div className="mt-1 font-mono text-2xl font-bold text-fuchsia-600 dark:text-fuchsia-400 tabular-nums">
            $
            {Math.round(
              filteredBenchmarks.reduce((a, b) => a + b.ticketPromedio, 0) / filteredBenchmarks.length,
            )}{' '}
            USD
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Adopción digital vs. Retención y Sensibilidad al Precio
              </h3>
              <p className="text-xs text-slate-500 dark:text-purple-300/70">Datos ilustrativos comparativos por arquetipo de segmento (%)</p>
            </div>
            <BarChart3 className="h-5 w-5 text-purple-600 dark:text-pink-400" />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredBenchmarks}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis dataKey="segmento" stroke={chartColors.axis} fontSize={11} />
                <YAxis domain={[0, 100]} stroke={chartColors.axis} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltipBg,
                    borderColor: chartColors.tooltipBorder,
                    color: chartColors.tooltipText,
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="adopcionPct" name="Adopción Digital (%)" fill="#9333EA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="retencionPct" name="Retención (%)" fill="#EC4899" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sensibilidadPrecio" name="Sensibilidad Precio (%)" fill="#C026D3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Composición de encuestados en laboratorio
            </h3>
            <p className="text-xs text-slate-500 dark:text-purple-300/70">
              Calculado dinámicamente desde las encuestas guardadas ({surveyTotals.totalResponses} registros)
            </p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={surveyTotals.segmentPie}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {surveyTotals.segmentPie.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltipBg,
                    borderColor: chartColors.tooltipBorder,
                    color: chartColors.tooltipText,
                    borderRadius: 8,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-purple-100">
            {surveyTotals.segmentPie.map((seg, idx) => (
              <span key={seg.name} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                {seg.name} (<span className="font-mono tabular-nums">{seg.value}</span>)
              </span>
            ))}
          </div>
        </section>

        <section className="lg:col-span-12 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Evolución de participación por canal comercial (Ejemplo educativo semestral)
            </h3>
            <p className="text-xs text-slate-500 dark:text-purple-300/70">
              Participación porcentual ilustrativa entre canal Directo D2C, Marketplaces y Retail Físico.
            </p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CHANNEL_MIX_BENCHMARK}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis dataKey="mes" stroke={chartColors.axis} fontSize={12} />
                <YAxis domain={[0, 60]} stroke={chartColors.axis} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: chartColors.tooltipBg,
                    borderColor: chartColors.tooltipBorder,
                    color: chartColors.tooltipText,
                    borderRadius: 8,
                  }}
                  formatter={(val: unknown) => [`${val}%`, undefined]}
                />
                <Line type="monotone" dataKey="directo" name="Canal Directo D2C" stroke="#9333EA" strokeWidth={2.5} />
                <Line type="monotone" dataKey="marketplace" name="Marketplaces" stroke="#EC4899" strokeWidth={2.5} />
                <Line type="monotone" dataKey="retail" name="Retail Tradicional" stroke="#C026D3" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
