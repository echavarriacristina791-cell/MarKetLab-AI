import { useState } from 'react';
import { CheckCircle2, Compass, Lightbulb, Sparkles } from 'lucide-react';
import type { InnovationCanvasData } from '../types/marketlab';

interface InnovationLabSectionProps {
  onAnalyzeWithAI: (title: string, summaryText: string) => void;
}

const PRESET_CANVASES: InnovationCanvasData[] = [
  {
    projectName: 'Trazabilidad Viva para Alimentos Artesanales (Ejemplo)',
    targetSegment: 'Consumidores urbanos preocupados por origen y frescura real',
    customerProblem: 'Desconfianza frente a etiquetas genéricas sobre cuándo y dónde fue producido un alimento.',
    valueProposition: 'Código QR dinámico en envase que muestra lote, fecha de cosecha y prueba de calidad en 3 segundos.',
    techEnabler: 'Etiquetado inteligente + base de datos verificable en la nube.',
    validationHypothesis: 'Si el 25% de los compradores escanea el QR en góndola, la recompra subirá en un piloto de 8 tiendas.',
    primaryMetric: 'Tasa de escaneo y repetición de compra a 30 días',
    methodology: 'Lean Startup',
  },
  {
    projectName: 'Asesoría Energética Modular para PyMEs (Ejemplo)',
    targetSegment: 'Comercios minoristas y restaurantes con alto consumo eléctrico',
    customerProblem: 'Desconocen qué equipos desperdician energía y temen invertir sin retorno claro.',
    valueProposition: 'Diagnóstico de 14 días con sensores temporales sin obra civil y plan pagado con el ahorro mensual.',
    techEnabler: 'Sensores IoT de pinza no invasiva + tablero predictivo de demanda.',
    validationHypothesis: 'Al menos 6 de cada 15 comercios entrevistados aceptarán una prueba gratuita de 14 días.',
    primaryMetric: 'Tasa de conversión de piloto a contrato anual',
    methodology: 'Jobs-to-be-Done',
  },
];

const METHOD_GUIDES: Record<InnovationCanvasData['methodology'], string> = {
  'Design Thinking': 'Empatizar con usuarios reales, definir la fricción raíz, idear múltiples soluciones y prototipar en baja fidelidad.',
  'Jobs-to-be-Done': 'Entender qué "trabajo" funcional, social o emocional contrata el cliente al elegir un producto.',
  'Lean Startup': 'Formular la hipótesis más riesgosa y construir un Producto Mínimo Viable (MVP) para medir aprendizaje validado.',
  'Océano Azul': 'Eliminar o reducir atributos costosos que el cliente no valora y crear valor diferencial donde nadie compite.',
};

export function InnovationLabSection({ onAnalyzeWithAI }: InnovationLabSectionProps) {
  const [canvas, setCanvas] = useState<InnovationCanvasData>(PRESET_CANVASES[0]);

  const checklist = [
    {
      label: 'Problema específico del cliente definido sin jerga interna',
      passed: canvas.customerProblem.trim().length > 20,
    },
    {
      label: 'Propuesta de valor centrada en beneficio medible',
      passed: canvas.valueProposition.trim().length > 20,
    },
    {
      label: 'Habilitador tecnológico realista y pertinente al problema',
      passed: canvas.techEnabler.trim().length > 10,
    },
    {
      label: 'Hipótesis falsable con criterio numérico o conductual de éxito',
      passed: canvas.validationHypothesis.trim().length > 20,
    },
    {
      label: 'Métrica clave de validación definida (no solo vanidad)',
      passed: canvas.primaryMetric.trim().length > 8,
    },
  ];

  const passedCount = checklist.filter((c) => c.passed).length;

  const handleEvaluateAI = () => {
    const summary = [
      `Proyecto de innovación: ${canvas.projectName}`,
      `Metodología elegida: ${canvas.methodology}`,
      `Segmento objetivo: ${canvas.targetSegment}`,
      `Problema detectado: ${canvas.customerProblem}`,
      `Propuesta de valor: ${canvas.valueProposition}`,
      `Habilitador tecnológico: ${canvas.techEnabler}`,
      `Hipótesis de validación rápida: ${canvas.validationHypothesis}`,
      `Métrica clave (KPI): ${canvas.primaryMetric}`,
    ].join('\n');
    onAnalyzeWithAI(`Lienzo de Innovación: ${canvas.projectName}`, summary);
  };

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 overflow-hidden shadow-xs dark:shadow-none">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
            Laboratorio de Innovación <span aria-hidden="true">·</span> Diseño de Propuestas de Valor
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Convierte hallazgos de mercado en experimentos de innovación
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
            Estructura tu idea de producto o servicio conectando el problema real del consumidor, el habilitador tecnológico y una hipótesis de validación rápida antes de comprometer grandes presupuestos.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {PRESET_CANVASES.map((preset, idx) => (
              <button
                key={preset.projectName}
                type="button"
                onClick={() => setCanvas(preset)}
                className="rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-[#0F081F] px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-purple-100 hover:border-pink-500 transition-colors"
              >
                Cargar ejemplo {idx + 1}: {preset.methodology}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px] bg-[#160A2B]">
          <img
            src="/src/assets/images/innovation_lab_studio_1796818261912.jpg"
            alt="Equipo multidisciplinario trabajando en estudio arquitectónico de innovación comercial"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover hue-rotate-[35deg] saturate-125"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-5 shadow-xs dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-950 dark:text-white">
              <Lightbulb className="h-5 w-5 text-pink-600 dark:text-pink-400" />
              Lienzo de Experimentación Comercial
            </div>
            <button
              type="button"
              onClick={handleEvaluateAI}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white hover:from-purple-500 hover:to-pink-500 whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Auditar propuesta con IA
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="inn-name" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Nombre de la iniciativa
              </label>
              <input
                id="inn-name"
                type="text"
                value={canvas.projectName}
                onChange={(e) => setCanvas((c) => ({ ...c, projectName: e.target.value }))}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="inn-method" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Marco metodológico
              </label>
              <select
                id="inn-method"
                value={canvas.methodology}
                onChange={(e) =>
                  setCanvas((c) => ({ ...c, methodology: e.target.value as InnovationCanvasData['methodology'] }))
                }
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              >
                <option value="Design Thinking">Design Thinking</option>
                <option value="Jobs-to-be-Done">Jobs-to-be-Done</option>
                <option value="Lean Startup">Lean Startup</option>
                <option value="Océano Azul">Océano Azul</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="inn-segment" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
              Segmento objetivo prioritario
            </label>
            <input
              id="inn-segment"
              type="text"
              value={canvas.targetSegment}
              onChange={(e) => setCanvas((c) => ({ ...c, targetSegment: e.target.value }))}
              className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="inn-problem" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Problema o fricción del cliente
              </label>
              <textarea
                id="inn-problem"
                rows={3}
                value={canvas.customerProblem}
                onChange={(e) => setCanvas((c) => ({ ...c, customerProblem: e.target.value }))}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="inn-value" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Propuesta de valor diferencial
              </label>
              <textarea
                id="inn-value"
                rows={3}
                value={canvas.valueProposition}
                onChange={(e) => setCanvas((c) => ({ ...c, valueProposition: e.target.value }))}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="inn-tech" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Tecnología o capacidad habilitadora
              </label>
              <input
                id="inn-tech"
                type="text"
                value={canvas.techEnabler}
                onChange={(e) => setCanvas((c) => ({ ...c, techEnabler: e.target.value }))}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="inn-metric" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Métrica principal de validación (KPI)
              </label>
              <input
                id="inn-metric"
                type="text"
                value={canvas.primaryMetric}
                onChange={(e) => setCanvas((c) => ({ ...c, primaryMetric: e.target.value }))}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="inn-hyp" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
              Hipótesis falsable y experimento mínimo (MVP)
            </label>
            <textarea
              id="inn-hyp"
              rows={2}
              value={canvas.validationHypothesis}
              onChange={(e) => setCanvas((c) => ({ ...c, validationHypothesis: e.target.value }))}
              className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
            />
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-3 shadow-xs dark:shadow-none">
            <div className="flex items-center gap-2 text-xs font-medium text-purple-600 dark:text-purple-400">
              <Compass className="h-4 w-4" />
              Enfoque activo: {canvas.methodology}
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-purple-100/85">{METHOD_GUIDES[canvas.methodology]}</p>
          </div>

          <div className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">Lista de rigor del lienzo</h3>
              <span className="font-mono text-xs text-pink-600 dark:text-pink-400 tabular-nums">{passedCount}/5 criterios</span>
            </div>
            <ul className="space-y-3">
              {checklist.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5 text-xs leading-relaxed">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 mt-0.5 ${item.passed ? 'text-pink-600 dark:text-pink-400' : 'text-slate-300 dark:text-purple-900'}`}
                  />
                  <span className={item.passed ? 'text-slate-800 dark:text-purple-100' : 'text-slate-400 dark:text-purple-300/40'}>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
