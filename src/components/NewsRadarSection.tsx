import { useState } from 'react';
import { AlertTriangle, ExternalLink, Globe, Info, Newspaper, Search } from 'lucide-react';
import { OFFLINE_NEWS_EXAMPLES } from '../data/educationalData';
import type { NewsSource } from '../types/marketlab';

interface NewsRadarSectionProps {
  aiConfigured: boolean | null;
}

const PRESET_TOPICS = [
  'Investigación de mercados e inteligencia artificial',
  'Comportamiento del consumidor y comercio digital',
  'Tecnología en retail y omnicanalidad',
  'Estrategias de precios y fidelización de clientes',
];

export function NewsRadarSection({ aiConfigured }: NewsRadarSectionProps) {
  const [topic, setTopic] = useState(PRESET_TOPICS[0]);
  const [loading, setLoading] = useState(false);
  const [errorInfo, setErrorInfo] = useState<{ message: string; config?: string } | null>(null);
  const [liveResult, setLiveResult] = useState<{
    summary: string;
    sources: NewsSource[];
    retrievedAt: string;
  } | null>(null);
  const [showOfflineExamples, setShowOfflineExamples] = useState(!aiConfigured);

  const handleFetchVerifiedNews = async (queryTopic?: string) => {
    const activeTopic = (queryTopic ?? topic).trim();
    if (!activeTopic) return;

    setLoading(true);
    setErrorInfo(null);
    setLiveResult(null);

    try {
      const res = await fetch('/api/news-radar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: activeTopic }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorInfo({
          message: data.error || 'No fue posible consultar noticias verificables.',
          config: data.configRequired,
        });
        setShowOfflineExamples(true);
        return;
      }

      setLiveResult({
        summary: data.summary || '',
        sources: Array.isArray(data.sources) ? data.sources : [],
        retrievedAt: data.retrievedAt || new Date().toISOString(),
      });
    } catch {
      setErrorInfo({
        message: 'Sin conexión con el servidor o sin acceso a internet.',
        config: 'Verifica tu conexión de red. Mientras tanto puedes consultar los casos de ejemplo identificados abajo.',
      });
      setShowOfflineExamples(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
          Radar de Noticias Verificables <span aria-hidden="true">·</span> Cero Fuentes Inventadas
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          Monitoreo de tendencias con respaldo documental real
        </h2>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
          Este módulo consulta búsqueda web en tiempo real únicamente cuando existe conexión válida y clave configurada en el servidor, mostrando los enlaces exactos devueltos por la búsqueda. Si no hay conexión o configuración activa, identifica claramente el contenido como material de ejemplo.
        </p>
      </div>

      <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-5 shadow-xs dark:shadow-none">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400" />
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Escribe un sector o tema de mercadeo para verificar noticias recientes..."
              className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
            />
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleFetchVerifiedNews()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Globe className="h-4 w-4" />
            {loading ? 'Buscando fuentes...' : 'Buscar noticias verificables'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESET_TOPICS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setTopic(preset);
                handleFetchVerifiedNews(preset);
              }}
              className="rounded-lg border border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] px-3 py-1.5 text-xs text-slate-700 dark:text-purple-200/80 hover:border-pink-400 dark:hover:border-pink-500/60 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>

        {aiConfigured === false && (
          <div className="flex items-start gap-3 rounded-xl border border-pink-300 dark:border-pink-500/35 bg-pink-50 dark:bg-pink-950/20 p-4 text-xs leading-relaxed text-pink-950 dark:text-pink-200">
            <Info className="h-4 w-4 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold">Configuración requerida para noticias en vivo:</strong>{' '}
              Para activar la búsqueda verificable en tiempo real, el entorno del servidor requiere la variable <code className="font-mono font-semibold">GEMINI_API_KEY</code> configurada en <strong>Settings &gt; Secrets</strong> y conexión activa a internet.
            </div>
          </div>
        )}
      </section>

      {errorInfo && (
        <section className="rounded-xl border border-rose-300 dark:border-rose-500/35 bg-rose-50 dark:bg-rose-950/20 p-5 text-sm space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-rose-800 dark:text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {errorInfo.message}
          </div>
          {errorInfo.config && <p className="text-xs text-rose-700 dark:text-rose-200/90 leading-relaxed">{errorInfo.config}</p>}
        </section>
      )}

      {liveResult && (
        <section className="rounded-2xl border border-purple-300 dark:border-purple-500/40 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 shadow-xs dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-200 dark:border-purple-900/50 pb-4">
            <div>
              <div className="text-xs font-medium text-fuchsia-700 dark:text-pink-400">
                Resultado verificado mediante búsqueda web <span aria-hidden="true">·</span> {liveResult.sources.length} fuentes enlazadas
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">Síntesis de actualidad sobre: {topic}</h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-purple-300/70 tabular-nums">
              {new Date(liveResult.retrievedAt).toLocaleString('es-ES')}
            </span>
          </div>

          <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-purple-100/90">{liveResult.summary}</div>

          <div className="pt-4 border-t border-purple-200 dark:border-purple-900/50 space-y-3">
            <h4 className="text-xs font-semibold text-slate-700 dark:text-purple-200">Fuentes web verificables consultadas</h4>
            {liveResult.sources.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-purple-300/70">
                La consulta no devolvió enlaces web específicos adjuntos. Refina el tema para obtener fuentes directas.
              </p>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {liveResult.sources.map((src) => (
                  <li key={src.uri}>
                    <a
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-3.5 text-xs text-purple-700 dark:text-pink-300 hover:border-pink-400 dark:hover:border-pink-500 transition-colors"
                    >
                      <span className="truncate font-medium">{src.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-purple-400" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-5 shadow-xs dark:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-pink-700 dark:text-pink-300">
              <Newspaper className="h-4 w-4" />
              Contenido de Ejemplo Educativo (Modo sin conexión — No corresponde a noticias en vivo)
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
              Casos ilustrativos de análisis de entorno comercial
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowOfflineExamples((prev) => !prev)}
            className="rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-[#0F081F] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-purple-200 hover:text-slate-950 dark:hover:text-white"
          >
            {showOfflineExamples ? 'Ocultar ejemplos' : 'Mostrar ejemplos'}
          </button>
        </div>

        {showOfflineExamples && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OFFLINE_NEWS_EXAMPLES.map((item) => (
              <article key={item.id} className="flex flex-col justify-between rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs text-slate-500 dark:text-purple-300/70">
                    {item.sector} <span aria-hidden="true">·</span> {item.methodTag}
                  </div>
                  <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">{item.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-purple-100/80">{item.summary}</p>
                </div>
                <div className="pt-3 border-t border-purple-200/80 dark:border-purple-900/50 text-xs text-purple-700 dark:text-pink-300 leading-relaxed">
                  <strong className="text-slate-950 dark:text-white">Aplicación práctica:</strong> {item.lesson}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
