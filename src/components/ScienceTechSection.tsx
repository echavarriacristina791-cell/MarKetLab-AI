import { useMemo, useState } from 'react';
import { Calculator, Cpu, Database, Microscope, ShieldCheck } from 'lucide-react';

const SCIENTIFIC_STEPS = [
  {
    step: '01',
    title: 'Observación y Pregunta Comercial',
    detail: 'Convertir una duda de negocio ("¿Por qué caen las ventas?") en una pregunta investigable medible.',
    tech: 'Analítica descriptiva, mapas de calor y registros históricos de venta.',
  },
  {
    step: '02',
    title: 'Formulación de Hipótesis',
    detail: 'Plantear una relación comprobable entre variables ("Reducir el tiempo de registro aumentará la conversión").',
    tech: 'Modelos conceptuales y revisión de fuentes secundarias verificadas.',
  },
  {
    step: '03',
    title: 'Diseño Muestral y Recolección',
    detail: 'Definir población objetivo, nivel de confianza, margen de error y método libre de sesgos.',
    tech: 'Encuestas digitales adaptativas, telemetría consentida y muestreo estratificado.',
  },
  {
    step: '04',
    title: 'Análisis Estadístico e IA',
    detail: 'Procesar frecuencias, varianza, correlación y codificar respuestas abiertas con revisión humana.',
    tech: 'Estadística inferencial, clustering de segmentos y procesamiento de lenguaje natural.',
  },
  {
    step: '05',
    title: 'Decisión y Validación Causal',
    detail: 'Implementar cambios en un grupo piloto controlado antes de escalar al total del mercado.',
    tech: 'Pruebas A/B controladas y monitoreo continuo de cohortes.',
  },
];

const Z_VALUES: Record<number, number> = {
  90: 1.645,
  95: 1.96,
  99: 2.576,
};

export function ScienceTechSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [populationSize, setPopulationSize] = useState(50000);
  const [confidenceLevel, setConfidenceLevel] = useState<90 | 95 | 99>(95);
  const [marginOfError, setMarginOfError] = useState(5);
  const [expectedProportion, setExpectedProportion] = useState(50);

  const sampleResult = useMemo(() => {
    const z = Z_VALUES[confidenceLevel];
    const p = expectedProportion / 100;
    const q = 1 - p;
    const e = marginOfError / 100;
    const infiniteN = (z * z * p * q) / (e * e);
    const finiteN = infiniteN / (1 + (infiniteN - 1) / Math.max(populationSize, 1));
    return {
      infinite: Math.ceil(infiniteN),
      finite: Math.ceil(finiteN),
      zScore: z,
    };
  }, [populationSize, confidenceLevel, marginOfError, expectedProportion]);

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 shadow-xs dark:shadow-none overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
            Fundamentos Científicos <span aria-hidden="true">·</span> Tecnología Aplicada al Mercadeo
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Del presentimiento a la evidencia medible
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
            El mercadeo contemporáneo combina rigor estadístico, psicología del consumidor y herramientas tecnológicas de captura y análisis. Aquí puedes recorrer el método científico aplicado y calcular muestras estadísticas reales.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-purple-200/80 dark:border-purple-900/50">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Microscope className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                Método Científico
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/70">Hipótesis falsables, control de sesgos y replicabilidad.</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Database className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                Ciencia de Datos
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/70">Segmentación cuantitativa, cohortes y elasticidad.</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
                Ética y Privacidad
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/70">Datos consentidos de primera parte y transparencia.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[240px] bg-[#160A2B]">
          <img
            src="/src/assets/images/lab_science_methodology_1796818261409.jpg"
            alt="Representación isométrica científica de prismas ópticos y planos de datos estadísticos"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover hue-rotate-[38deg] saturate-125"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 shadow-xs dark:shadow-none">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Ciclo Científico en Investigación de Mercados</h3>
            <p className="text-sm text-slate-600 dark:text-purple-200/75">Selecciona cada etapa para ver el objetivo metodológico y la tecnología asociada.</p>
          </div>
          <div className="font-mono text-xs text-slate-500 dark:text-purple-300/70 tabular-nums">Etapa {activeStep + 1} de 5</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {SCIENTIFIC_STEPS.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                activeStep === idx
                  ? 'border-pink-500 bg-purple-50 dark:bg-purple-600/20 text-slate-950 dark:text-white'
                  : 'border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] text-slate-600 dark:text-purple-200/70 hover:border-purple-300 dark:hover:border-purple-700 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <div className="font-mono text-xs text-purple-600 dark:text-pink-400 tabular-nums">{item.step}</div>
              <div className="mt-1 text-xs font-semibold leading-snug">{item.title}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-5 sm:p-6">
          <div>
            <div className="text-xs font-medium text-purple-600 dark:text-purple-400">Rigor metodológico</div>
            <h4 className="mt-1 font-display text-lg font-semibold text-slate-950 dark:text-white">
              {SCIENTIFIC_STEPS[activeStep].step}. {SCIENTIFIC_STEPS[activeStep].title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-purple-100/85">{SCIENTIFIC_STEPS[activeStep].detail}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-pink-600 dark:text-pink-400">
              <Cpu className="h-3.5 w-3.5" />
              Habilitador tecnológico
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-purple-100/85">{SCIENTIFIC_STEPS[activeStep].tech}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 shadow-xs dark:shadow-none">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-purple-600 dark:text-purple-400">
              <Calculator className="h-4 w-4" />
              Herramienta Estadística Real
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
              Calculadora de Tamaño Muestral
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/75">
              Calcula cuántas personas necesitas encuestar para que tu investigación descriptiva sea estadísticamente representativa.
            </p>
          </div>
          <div className="rounded-lg border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-[#0F081F] px-4 py-2.5 font-mono text-xs text-slate-700 dark:text-purple-200">
            n = (Z² · p · q) / e²
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="pop-size" className="font-medium text-slate-800 dark:text-slate-200">
                  Tamaño de la población objetivo (N)
                </label>
                <span className="font-mono text-purple-600 dark:text-purple-400 tabular-nums">
                  {populationSize.toLocaleString('es-ES')} personas
                </span>
              </div>
              <input
                id="pop-size"
                type="range"
                min={500}
                max={500000}
                step={500}
                value={populationSize}
                onChange={(e) => setPopulationSize(Number(e.target.value))}
                className="mt-2 w-full accent-purple-600 dark:accent-purple-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">Nivel de confianza estadística</div>
              <div className="grid grid-cols-3 gap-2">
                {([90, 95, 99] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setConfidenceLevel(lvl)}
                    className={`rounded-lg py-2.5 text-sm font-semibold tabular-nums transition-colors ${
                      confidenceLevel === lvl
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'border border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] text-slate-700 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-[#1B1034]'
                    }`}
                  >
                    {lvl}% (Z={Z_VALUES[lvl]})
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="margin-error" className="font-medium text-slate-800 dark:text-slate-200">
                  Margen de error máximo aceptado (e)
                </label>
                <span className="font-mono text-pink-600 dark:text-pink-400 tabular-nums">±{marginOfError}%</span>
              </div>
              <input
                id="margin-error"
                type="range"
                min={1}
                max={10}
                step={1}
                value={marginOfError}
                onChange={(e) => setMarginOfError(Number(e.target.value))}
                className="mt-2 w-full accent-pink-600 dark:accent-pink-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="prop-p" className="font-medium text-slate-800 dark:text-slate-200">
                  Variabilidad esperada (p) — 50% es el escenario más exigente
                </label>
                <span className="font-mono text-slate-600 dark:text-purple-200 tabular-nums">{expectedProportion}%</span>
              </div>
              <input
                id="prop-p"
                type="range"
                min={10}
                max={90}
                step={5}
                value={expectedProportion}
                onChange={(e) => setExpectedProportion(Number(e.target.value))}
                className="mt-2 w-full accent-fuchsia-600 dark:accent-fuchsia-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-6 space-y-5">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-purple-300/70">Muestra recomendada ajustada (población finita)</div>
              <div className="mt-2 font-display text-4xl font-bold text-slate-950 dark:text-white tabular-nums">
                {sampleResult.finite.toLocaleString('es-ES')} <span className="text-lg font-normal text-slate-500 dark:text-purple-300/70">encuestas</span>
              </div>
              <div className="mt-3 text-xs text-slate-500 dark:text-purple-300/70 tabular-nums">
                Población infinita equivalente: {sampleResult.infinite.toLocaleString('es-ES')} respuestas · Z = {sampleResult.zScore}
              </div>
            </div>

            <div className="pt-4 border-t border-purple-200/80 dark:border-purple-900/50 text-xs leading-relaxed text-slate-700 dark:text-purple-100/85 space-y-1.5">
              <p>
                <strong className="text-slate-950 dark:text-white">Interpretación sencilla:</strong> Si encuestas aleatoriamente a{' '}
                <span className="font-mono font-semibold text-purple-600 dark:text-purple-400 tabular-nums">{sampleResult.finite}</span> personas de tu mercado objetivo, los resultados reflejarán la realidad con un{' '}
                <span className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">{confidenceLevel}%</span> de certeza y una variación máxima de{' '}
                <span className="font-mono font-semibold text-pink-600 dark:text-pink-400 tabular-nums">±{marginOfError}%</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
