import { ArrowRight, BarChart3, BrainCircuit, Compass, FlaskConical, Lightbulb, Newspaper, SlidersHorizontal, Trophy } from 'lucide-react';
import type { SectionId } from '../types/marketlab';
import { LogoMark } from './LogoMark';

interface HeroOverviewProps {
  onNavigate: (section: SectionId) => void;
  aiConfigured: boolean | null;
}

const LAB_MODULES: Array<{
  id: SectionId;
  index: string;
  title: string;
  description: string;
  meta: string;
  accentClass: string;
  icon: typeof FlaskConical;
}> = [
  {
    id: 'ciencia',
    index: '01',
    title: 'Ciencia y Tecnología',
    description: 'Método científico aplicado al mercado, arquitectura analítica y calculadora real de tamaño muestral.',
    meta: 'Estadística aplicada · Calculadora de muestra',
    accentClass: 'text-purple-600 dark:text-purple-400',
    icon: FlaskConical,
  },
  {
    id: 'investigacion',
    index: '02',
    title: 'Centro de Investigación',
    description: 'Estudios exploratorios, descriptivos y causales, fuentes, segmentación y creador/analizador de encuestas.',
    meta: 'Cualitativa y cuantitativa · Creador de encuestas',
    accentClass: 'text-pink-600 dark:text-pink-400',
    icon: Compass,
  },
  {
    id: 'radar',
    index: '03',
    title: 'Radar de Noticias Verificables',
    description: 'Consulta novedades de mercadeo y consumo respaldadas por fuentes web reales cuando hay conexión activa.',
    meta: 'Búsqueda verificable · Sin fuentes inventadas',
    accentClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    icon: Newspaper,
  },
  {
    id: 'ia',
    index: '04',
    title: 'Analizador y Asistente IA',
    description: 'Diagnóstico inteligente de datos comerciales y chat empresarial conectado al modelo de lenguaje.',
    meta: 'Análisis estructurado · Consultoría empresarial',
    accentClass: 'text-purple-600 dark:text-purple-400',
    icon: BrainCircuit,
  },
  {
    id: 'simulador',
    index: '05',
    title: 'Simulador Comercial',
    description: 'Modela producto, precio, promociones, distribución y publicidad comparando escenarios y márgenes.',
    meta: 'Mix de mercadeo · Resultados simulados',
    accentClass: 'text-pink-600 dark:text-pink-400',
    icon: SlidersHorizontal,
  },
  {
    id: 'innovacion',
    index: '06',
    title: 'Laboratorio de Innovación',
    description: 'Diseña propuestas de valor, hipótesis de experimentación rápida y métricas clave de validación.',
    meta: 'Lienzo interactivo · Métodos ágiles',
    accentClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    icon: Lightbulb,
  },
  {
    id: 'desafios',
    index: '07',
    title: 'Desafíos Interactivos',
    description: 'Resuelve casos prácticos de sesgo muestral, elasticidad de precios, causalidad y canales comerciales.',
    meta: '5 casos prácticos · Retroalimentación inmediata',
    accentClass: 'text-purple-600 dark:text-purple-400',
    icon: Trophy,
  },
  {
    id: 'conocimiento',
    index: '08',
    title: 'Panel de Conocimiento',
    description: 'Visualiza gráficos dinámicos que combinan datos de ejemplo por segmento con tus propias encuestas.',
    meta: 'Gráficos dinámicos · Exploración visual',
    accentClass: 'text-pink-600 dark:text-pink-400',
    icon: BarChart3,
  },
];

export function HeroOverview({ onNavigate, aiConfigured }: HeroOverviewProps) {
  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/85 dark:bg-[#130A26]/80 backdrop-blur-md shadow-sm dark:shadow-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-12 space-y-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <LogoMark className="h-10 w-10 shrink-0" />
                <div className="text-xs font-medium tracking-wide text-purple-700 dark:text-purple-300/80">
                  MARKETLAB AI <span aria-hidden="true">·</span> Laboratorio Inteligente de Mercadeo
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
                Ciencia, tecnología e investigación para decisiones comerciales rigurosas
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
                Explora metodologías de investigación de mercados, diseña y analiza encuestas reales o de ejemplo, simula estrategias de producto, precio y canales, y consulta al asistente inteligente con transparencia total sobre fuentes y simulaciones.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('investigacion')}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:from-purple-500 hover:to-pink-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-pink-500"
                >
                  Explorar Investigación y Encuestas
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('simulador')}
                  className="inline-flex items-center gap-2 rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/70 dark:bg-[#1B0F33] px-5 py-3 text-sm font-semibold text-purple-950 dark:text-purple-100 transition-colors hover:bg-purple-100 dark:hover:bg-[#251544] whitespace-nowrap shrink-0"
                >
                  Abrir Simulador Comercial
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 border-t border-purple-200/80 dark:border-purple-900/50 text-xs text-slate-500 dark:text-purple-200/70">
                <span>
                  Estado del modelo IA:{' '}
                  <strong className="font-medium text-slate-800 dark:text-white">
                    {aiConfigured === null
                      ? 'Verificando servidor'
                      : aiConfigured
                        ? 'Conexión lista en servidor'
                        : 'Sin clave GEMINI_API_KEY configurada (modos locales disponibles)'}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>Datos de ejemplo y simulaciones identificados explícitamente</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#160A2B]">
            <img
              src="/src/assets/images/hero_marketlab_neural_1796818260011.jpg"
              alt="Visualización arquitectónica de redes de datos de mercado"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover hue-rotate-[38deg] saturate-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-purple-500/15 to-pink-500/10 dark:from-[#130A26] dark:via-purple-900/35 dark:to-pink-900/20 lg:bg-gradient-to-r lg:from-white lg:via-white/20 lg:to-pink-500/15 lg:dark:from-[#130A26] lg:dark:via-[#130A26]/35 lg:dark:to-pink-900/20" />
          </div>
        </div>
      </section>

      <section aria-label="Pilares del laboratorio" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="font-mono text-xs font-medium text-purple-600 dark:text-purple-400 tabular-nums">01 · Metodología</div>
          <div className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">Exploratoria, Descriptiva y Causal</div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Diferencia cuándo explorar hipótesis, medir muestras o comprobar causalidad.
          </p>
        </div>
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="font-mono text-xs font-medium text-pink-600 dark:text-pink-400 tabular-nums">02 · Instrumentos</div>
          <div className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">Creador y Analizador de Encuestas</div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Construye cuestionarios, captura respuestas y analiza gráficos de frecuencia en vivo.
          </p>
        </div>
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="font-mono text-xs font-medium text-fuchsia-600 dark:text-fuchsia-400 tabular-nums">03 · Estrategia</div>
          <div className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">Simulador de 5 Palancas</div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Ajusta producto, precio, promociones, distribución y publicidad con curvas de margen.
          </p>
        </div>
        <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
          <div className="font-mono text-xs font-medium text-purple-600 dark:text-purple-400 tabular-nums">04 · Evidencia</div>
          <div className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">Asistente IA y Radar Verificable</div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Respuestas empresariales con modelo conectado y noticias con enlaces reales verificables.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Módulos del Laboratorio</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/75">
              Selecciona cualquier área para trabajar de forma práctica e interactiva.
            </p>
          </div>
          <div className="text-xs text-slate-500 dark:text-purple-300/70">8 módulos integrados · Navegación directa</div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LAB_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group flex flex-col justify-between rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 text-left shadow-xs dark:shadow-none transition-all hover:border-pink-400 dark:hover:border-pink-500/60 hover:bg-white dark:hover:bg-[#1A0E33] focus-visible:outline-2 focus-visible:outline-pink-500"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-500 dark:text-purple-300/70 tabular-nums">{mod.index}.</span>
                    <Icon className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 ${mod.accentClass}`} />
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-slate-950 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-300">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-purple-200/75">{mod.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-purple-100 dark:border-purple-900/50 text-xs text-slate-500 dark:text-purple-300/70">
                  {mod.meta}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
