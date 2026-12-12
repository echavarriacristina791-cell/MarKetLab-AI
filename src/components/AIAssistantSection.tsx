import { useEffect, useState } from 'react';
import { AlertCircle, BrainCircuit, Info, MessageSquare, Send, Sparkles } from 'lucide-react';
import type { StructuredAIAnalysis } from '../types/marketlab';

interface AIAssistantSectionProps {
  aiConfigured: boolean | null;
  pendingAnalysis: { title: string; text: string } | null;
  onClearPendingAnalysis: () => void;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  '¿Cómo diferencio si necesito una investigación exploratoria o una descriptiva para un producto nuevo?',
  '¿Qué variables debo incluir para segmentar clientes B2B de servicios tecnológicos?',
  '¿Cómo reduzco la guerra de descuentos sin perder volumen de ventas?',
  '¿Qué métricas determinan si una campaña publicitaria digital es realmente rentable?',
];

export function AIAssistantSection({
  aiConfigured,
  pendingAnalysis,
  onClearPendingAnalysis,
}: AIAssistantSectionProps) {
  const [activeMode, setActiveMode] = useState<'analizador' | 'asistente'>('analizador');

  const [analysisMode, setAnalysisMode] = useState<'survey' | 'strategy' | 'innovation'>('survey');
  const [analysisTitle, setAnalysisTitle] = useState('Diagnóstico de adopción y precios (Ejemplo de entrada)');
  const [analysisInput, setAnalysisInput] = useState(
    'Encuesta piloto (n=12): El 33% valora cero azúcar añadida, el 25% ingredientes naturales y el 25% precio accesible. La disposición promedio a pagar un 15% adicional por envase reciclable es de 3.9 sobre 5. Los estudiantes universitarios muestran mayor sensibilidad al precio que los deportistas urbanos.',
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<{ message: string; config?: string } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<StructuredAIAnalysis | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Soy el Asistente Empresarial de MARKETLAB AI. Puedo ayudarte a diseñar investigaciones de mercados, interpretar encuestas, estructurar estrategias de precios, analizar competencia o planear experimentos comerciales cuando el modelo esté conectado.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<{ message: string; config?: string } | null>(null);

  useEffect(() => {
    if (pendingAnalysis) {
      setActiveMode('analizador');
      setAnalysisTitle(pendingAnalysis.title);
      setAnalysisInput(pendingAnalysis.text);
      setAnalysisResult(null);
      setAnalysisError(null);
      onClearPendingAnalysis();
    }
  }, [pendingAnalysis, onClearPendingAnalysis]);

  const handleRunAnalysis = async () => {
    setAnalyzing(true);
    setAnalysisError(null);
    setAnalysisResult(null);

    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: analysisMode,
          title: analysisTitle,
          inputText: analysisInput,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAnalysisError({
          message: data.error || 'No fue posible ejecutar el análisis inteligente.',
          config: data.configRequired,
        });
        return;
      }
      setAnalysisResult(data.analysis);
    } catch {
      setAnalysisError({
        message: 'Error de conexión con el servidor al intentar ejecutar el análisis.',
        config: 'Comprueba tu red y la configuración de GEMINI_API_KEY en Settings > Secrets.',
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSendChat = async (textOverride?: string) => {
    const outgoing = (textOverride ?? chatInput).trim();
    if (!outgoing || chatLoading) return;

    const nextHistory: ChatMessage[] = [...messages, { role: 'user', text: outgoing }];
    setMessages(nextHistory);
    if (!textOverride) setChatInput('');
    setChatError(null);
    setChatLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory,
          context: `Modo activo: ${activeMode}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setChatError({
          message: data.error || 'El asistente no pudo responder en este momento.',
          config: data.configRequired,
        });
        return;
      }
      setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
    } catch {
      setChatError({
        message: 'No se pudo conectar con el servidor del asistente.',
        config: 'Verifica tu conexión o la configuración del modelo en Settings > Secrets.',
      });
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-purple-200 dark:border-purple-900/50 pb-6">
        <div>
          <div className="text-xs font-medium text-purple-600 dark:text-pink-400">
            Analizador Inteligente y Asistente Empresarial <span aria-hidden="true">·</span> Conexión Server-Side
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Diagnóstico estratégico y consultoría de mercados con IA
          </h2>
        </div>

        <div className="flex rounded-xl border border-purple-200 dark:border-purple-900/60 bg-white/95 dark:bg-[#110922] p-1 shadow-xs dark:shadow-none">
          <button
            type="button"
            onClick={() => setActiveMode('analizador')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeMode === 'analizador'
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-purple-200/75 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <BrainCircuit className="h-4 w-4" />
            Analizador Inteligente
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('asistente')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeMode === 'asistente'
                ? 'bg-pink-600 text-white'
                : 'text-slate-600 dark:text-purple-200/75 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            Asistente Empresarial
          </button>
        </div>
      </div>

      {aiConfigured === false && (
        <div className="flex items-start gap-3 rounded-xl border border-pink-300 dark:border-pink-500/35 bg-pink-50 dark:bg-pink-950/20 p-4 text-xs leading-relaxed text-pink-950 dark:text-pink-200">
          <Info className="h-4 w-4 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold">Requisito de configuración para IA en vivo:</strong>{' '}
            No se detectó una clave activa en <code className="font-mono font-semibold">GEMINI_API_KEY</code>. Para que el Analizador Inteligente y el Asistente Empresarial respondan con el modelo de IA, configura la clave en el panel <strong>Settings &gt; Secrets</strong> de AI Studio. La plataforma no simula respuestas falsas de IA cuando no hay conexión válida.
          </div>
        </div>
      )}

      {activeMode === 'analizador' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-5 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">Datos o escenario a diagnosticar</h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/75">
                Pega resultados de encuestas, hallazgos de entrevistas, métricas comerciales o importa un caso desde otros módulos.
              </p>
            </div>

            <div>
              <label htmlFor="ai-mode" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Tipo de diagnóstico
              </label>
              <select
                id="ai-mode"
                value={analysisMode}
                onChange={(e) => setAnalysisMode(e.target.value as 'survey' | 'strategy' | 'innovation')}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              >
                <option value="survey">Análisis de encuesta / investigación</option>
                <option value="strategy">Evaluación de estrategia comercial</option>
                <option value="innovation">Auditoría de propuesta de innovación</option>
              </select>
            </div>

            <div>
              <label htmlFor="ai-title" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Título del caso
              </label>
              <input
                id="ai-title"
                type="text"
                value={analysisTitle}
                onChange={(e) => setAnalysisTitle(e.target.value)}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="ai-input" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                Datos observados o contexto
              </label>
              <textarea
                id="ai-input"
                rows={7}
                value={analysisInput}
                onChange={(e) => setAnalysisInput(e.target.value)}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
            </div>

            <button
              type="button"
              disabled={analyzing}
              onClick={handleRunAnalysis}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-semibold text-white hover:from-purple-500 hover:to-pink-500 disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              {analyzing ? 'Procesando diagnóstico...' : 'Generar diagnóstico estructurado'}
            </button>
          </section>

          <section className="lg:col-span-7 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 min-h-[420px] shadow-xs dark:shadow-none">
            {analysisError && (
              <div className="rounded-xl border border-rose-300 dark:border-rose-500/35 bg-rose-50 dark:bg-rose-950/20 p-5 text-sm space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-rose-800 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {analysisError.message}
                </div>
                {analysisError.config && <p className="text-xs text-rose-700 dark:text-rose-200/90">{analysisError.config}</p>}
              </div>
            )}

            {!analysisResult && !analysisError && !analyzing && (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center space-y-3">
                <BrainCircuit className="h-10 w-10 text-purple-600/80 dark:text-pink-400/80" />
                <h4 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  Listo para analizar evidencia comercial
                </h4>
                <p className="max-w-md text-sm text-slate-600 dark:text-purple-200/75">
                  Presiona “Generar diagnóstico estructurado” para extraer hallazgos objetivos, riesgos metodológicos, recomendaciones accionables y el siguiente paso de investigación.
                </p>
              </div>
            )}

            {analyzing && (
              <div className="space-y-4 py-8">
                <div className="h-5 w-2/3 rounded bg-purple-200 dark:bg-purple-900/50 animate-pulse" />
                <div className="h-20 w-full rounded bg-purple-100 dark:bg-purple-900/35 animate-pulse" />
                <div className="h-28 w-full rounded bg-purple-100 dark:bg-purple-900/35 animate-pulse" />
              </div>
            )}

            {analysisResult && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-medium text-purple-600 dark:text-pink-400">Resumen Ejecutivo</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-purple-50">{analysisResult.resumenEjecutivo}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4 space-y-2">
                    <div className="text-xs font-semibold text-purple-700 dark:text-purple-400">Hallazgos Clave</div>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-purple-100/85 leading-relaxed">
                      {analysisResult.hallazgosClave.map((h) => (
                        <li key={h}>· {h}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4 space-y-2">
                    <div className="text-xs font-semibold text-pink-700 dark:text-pink-400">Riesgos y Sesgos a Vigilar</div>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-purple-100/85 leading-relaxed">
                      {analysisResult.riesgosYSesgos.map((r) => (
                        <li key={r}>· {r}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4 space-y-2">
                  <div className="text-xs font-semibold text-fuchsia-700 dark:text-fuchsia-400">Recomendaciones Accionables</div>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-purple-100/85 leading-relaxed">
                    {analysisResult.recomendacionesAccionables.map((rec) => (
                      <li key={rec}>· {rec}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-purple-300 dark:border-purple-500/35 bg-purple-50/70 dark:bg-purple-950/30 p-4">
                  <div className="text-xs font-semibold text-purple-800 dark:text-purple-300">Siguiente paso metodológico recomendado</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-purple-100">
                    {analysisResult.siguientePasoInvestigacion}
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {activeMode === 'asistente' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">Consultas sugeridas</h3>
            <p className="text-xs text-slate-600 dark:text-purple-200/75">
              Haz clic en cualquier pregunta empresarial o redacta tu propio caso en el chat.
            </p>
            <div className="space-y-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSendChat(q)}
                  className="w-full rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-3 text-left text-xs leading-relaxed text-slate-700 dark:text-purple-100/85 hover:border-pink-400 dark:hover:border-pink-500/60 hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </aside>

          <section className="lg:col-span-8 flex flex-col rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 overflow-hidden shadow-xs dark:shadow-none">
            <div className="flex-1 max-h-[460px] overflow-y-auto p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'border border-purple-200 dark:border-purple-900/50 bg-purple-50/50 dark:bg-[#0F081F] text-slate-800 dark:text-purple-100'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="text-xs text-slate-500 dark:text-purple-300/70">Consultando al asistente empresarial...</div>
              )}

              {chatError && (
                <div className="rounded-xl border border-rose-300 dark:border-rose-500/35 bg-rose-50 dark:bg-rose-950/20 p-4 text-xs space-y-1">
                  <div className="font-semibold text-rose-800 dark:text-rose-300">{chatError.message}</div>
                  {chatError.config && <div className="text-rose-700 dark:text-rose-200/90">{chatError.config}</div>}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="flex items-center gap-3 border-t border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe una pregunta sobre estrategia comercial, investigación o precios..."
                className="flex-1 rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#150C2B] px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-pink-500 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Send className="h-4 w-4" />
                Enviar
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
