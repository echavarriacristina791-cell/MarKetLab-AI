import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CheckCircle2, ClipboardList, Layers, Plus, Send, Trash2, Users } from 'lucide-react';
import {
  CONSUMER_JOURNEY_STAGES,
  RESEARCH_TYPES,
  SEGMENTATION_PILLARS,
  SOURCE_TYPES,
  TECHNIQUE_COMPARISON,
} from '../data/educationalData';
import type { QuestionType, Survey, SurveyQuestion } from '../types/marketlab';

interface ResearchCenterSectionProps {
  surveys: Survey[];
  onAddSurvey: (survey: Survey) => void;
  onAddResponse: (surveyId: string, segment: string, answers: Record<string, string | number>) => void;
  onAnalyzeWithAI: (title: string, summaryText: string) => void;
  isDark: boolean;
}

type ResearchTab = 'metodologia' | 'segmentacion' | 'encuestas';
type SurveyToolTab = 'analizar' | 'responder' | 'crear';

export function ResearchCenterSection({
  surveys,
  onAddSurvey,
  onAddResponse,
  onAnalyzeWithAI,
  isDark,
}: ResearchCenterSectionProps) {
  const [activeTab, setActiveTab] = useState<ResearchTab>('metodologia');
  const [selectedMethod, setSelectedMethod] = useState<'exploratoria' | 'descriptiva' | 'causal'>('exploratoria');

  const [competitors, setCompetitors] = useState([
    { nombre: 'Tu Propuesta (Ejemplo)', calidad: 8, precioCompetitivo: 7, experienciaDigital: 9, cobertura: 6 },
    { nombre: 'Líder Tradicional (Ejemplo)', calidad: 8, precioCompetitivo: 5, experienciaDigital: 6, cobertura: 9 },
    { nombre: 'Alternativa Bajo Costo (Ejemplo)', calidad: 5, precioCompetitivo: 9, experienciaDigital: 5, cobertura: 7 },
  ]);

  const [selectedSurveyId, setSelectedSurveyId] = useState<string>(surveys[0]?.id ?? '');
  const [surveyTab, setSurveyTab] = useState<SurveyToolTab>('analizar');

  const [respondentSegment, setRespondentSegment] = useState('Profesional Joven');
  const [responseDraft, setResponseDraft] = useState<Record<string, string | number>>({});
  const [responseSuccess, setResponseSuccess] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newObjective, setNewObjective] = useState<'Exploratoria' | 'Descriptiva' | 'Causal'>('Descriptiva');
  const [newQuestions, setNewQuestions] = useState<SurveyQuestion[]>([
    {
      id: 'nq1',
      prompt: '¿Qué factor influye más en tu decisión de compra?',
      type: 'multiple',
      options: ['Calidad comprobada', 'Precio y promociones', 'Recomendación', 'Rapidez de entrega'],
    },
    {
      id: 'nq2',
      prompt: 'Nivel de satisfacción con las opciones actuales del mercado (1 a 5)',
      type: 'likert',
    },
  ]);
  const [draftPrompt, setDraftPrompt] = useState('');
  const [draftType, setDraftType] = useState<QuestionType>('multiple');
  const [draftOptionsText, setDraftOptionsText] = useState('Opción A, Opción B, Opción C');
  const [createError, setCreateError] = useState('');

  const chartColors = {
    grid: isDark ? '#2A1846' : '#F3E8FF',
    axis: isDark ? '#D8B4FE' : '#6B21A8',
    categoryAxis: isDark ? '#F5D0FE' : '#4C1D95',
    tooltipBg: isDark ? '#160B2B' : '#FFFFFF',
    tooltipBorder: isDark ? '#581C87' : '#E9D5FF',
    tooltipText: isDark ? '#FDF4FF' : '#1E1B4B',
  };

  const activeSurvey = useMemo(
    () => surveys.find((s) => s.id === selectedSurveyId) ?? surveys[0],
    [surveys, selectedSurveyId],
  );

  const methodDetail = RESEARCH_TYPES.find((r) => r.id === selectedMethod) ?? RESEARCH_TYPES[0];

  const handleAddDraftQuestion = () => {
    const clean = draftPrompt.trim();
    if (!clean) {
      setCreateError('Escribe el enunciado de la pregunta antes de agregarla.');
      return;
    }
    const q: SurveyQuestion = {
      id: `q-${Date.now()}`,
      prompt: clean,
      type: draftType,
      ...(draftType === 'multiple'
        ? {
            options: draftOptionsText
              .split(',')
              .map((o) => o.trim())
              .filter(Boolean),
          }
        : {}),
    };
    if (q.type === 'multiple' && (!q.options || q.options.length < 2)) {
      setCreateError('Las preguntas de opción múltiple requieren al menos 2 opciones separadas por coma.');
      return;
    }
    setCreateError('');
    setNewQuestions((prev) => [...prev, q]);
    setDraftPrompt('');
  };

  const handleCreateSurvey = () => {
    if (!newTitle.trim()) {
      setCreateError('Ingresa un título para tu encuesta.');
      return;
    }
    if (newQuestions.length === 0) {
      setCreateError('Agrega al menos una pregunta.');
      return;
    }
    const created: Survey = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      description:
        newDescription.trim() || 'Encuesta personalizada creada en el Centro de Investigación MARKETLAB AI.',
      objective: newObjective,
      isExampleData: false,
      createdAt: new Date().toISOString().slice(0, 10),
      questions: newQuestions,
      responses: [],
    };
    onAddSurvey(created);
    setSelectedSurveyId(created.id);
    setSurveyTab('responder');
    setNewTitle('');
    setNewDescription('');
    setCreateError('');
  };

  const handleSubmitSurveyResponse = () => {
    if (!activeSurvey) return;
    const filledAnswers: Record<string, string | number> = {};
    for (const q of activeSurvey.questions) {
      const val = responseDraft[q.id];
      if (q.type === 'likert') {
        filledAnswers[q.id] = typeof val === 'number' ? val : 3;
      } else if (q.type === 'multiple') {
        filledAnswers[q.id] = typeof val === 'string' && val ? val : q.options?.[0] ?? 'Sin respuesta';
      } else {
        filledAnswers[q.id] = typeof val === 'string' && val.trim() ? val.trim() : 'Sin comentario adicional';
      }
    }
    onAddResponse(activeSurvey.id, respondentSegment, filledAnswers);
    setResponseDraft({});
    setResponseSuccess(true);
    setTimeout(() => setResponseSuccess(false), 3000);
  };

  const handleSendSurveyToAI = () => {
    if (!activeSurvey) return;
    const summaryLines = [
      `Encuesta: ${activeSurvey.title} (${activeSurvey.objective})`,
      `Tipo de fuente: ${activeSurvey.isExampleData ? 'Datos de ejemplo educativos' : 'Datos recolectados por usuario'}`,
      `Total respuestas: ${activeSurvey.responses.length}`,
    ];
    for (const q of activeSurvey.questions) {
      if (q.type === 'multiple' && q.options) {
        const counts = q.options.map((opt) => {
          const c = activeSurvey.responses.filter((r) => r.answers[q.id] === opt).length;
          return `${opt}: ${c}`;
        });
        summaryLines.push(`Pregunta "${q.prompt}": ${counts.join(', ')}`);
      } else if (q.type === 'likert') {
        const nums = activeSurvey.responses
          .map((r) => Number(r.answers[q.id]))
          .filter((n) => !Number.isNaN(n) && n > 0);
        const avg = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2) : 'N/A';
        summaryLines.push(`Pregunta escala 1-5 "${q.prompt}": promedio ${avg} (n=${nums.length})`);
      } else {
        const texts = activeSurvey.responses
          .map((r) => String(r.answers[q.id] ?? '').trim())
          .filter(Boolean)
          .slice(0, 6);
        summaryLines.push(`Comentarios en "${q.prompt}": ${texts.join(' | ')}`);
      }
    }
    onAnalyzeWithAI(activeSurvey.title, summaryLines.join('\n'));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-purple-200 dark:border-purple-900/50 pb-6">
        <div>
          <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
            Centro de Investigación de Mercados <span aria-hidden="true">·</span> Metodología y Captura
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Diseño de estudios, segmentación y laboratorio de encuestas
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl border border-purple-200 dark:border-purple-900/60 bg-white/95 dark:bg-[#110922] p-1 shadow-xs dark:shadow-none">
          {(
            [
              { id: 'metodologia', label: 'Tipos, Técnicas y Fuentes' },
              { id: 'segmentacion', label: 'Consumidor y Competencia' },
              { id: 'encuestas', label: 'Creador y Analizador de Encuestas' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-slate-600 dark:text-purple-200/75 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'metodologia' && (
        <div className="space-y-8">
          <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 shadow-xs dark:shadow-none">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  1. Investigación Exploratoria, Descriptiva y Causal
                </h3>
                <p className="text-sm text-slate-600 dark:text-purple-200/75">
                  Elige el diseño adecuado según el nivel de certeza que necesitas alcanzar.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 rounded-lg border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-[#0F081F] p-1">
                {RESEARCH_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedMethod(type.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors whitespace-nowrap shrink-0 ${
                      selectedMethod === type.id
                        ? 'bg-pink-600 text-white'
                        : 'text-slate-600 dark:text-purple-200/75 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {type.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-6">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h4 className="font-display text-lg font-bold text-slate-950 dark:text-white">{methodDetail.title}</h4>
                  <p className="text-sm text-purple-600 dark:text-pink-400 mt-0.5">{methodDetail.subtitle}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-purple-300/70">Objetivo principal</div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-purple-100/90">{methodDetail.goal}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-purple-300/70">Cuándo aplicarla</div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-purple-100/80">{methodDetail.whenToUse}</p>
                </div>
                <div className="rounded-lg border border-purple-200 dark:border-purple-900/50 bg-white dark:bg-[#160B2B] p-4">
                  <div className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400">Caso ilustrativo</div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-purple-100/85 leading-relaxed">{methodDetail.example}</p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-purple-300/70 mb-2">Métodos frecuentes</div>
                  <ul className="space-y-2">
                    {methodDetail.methods.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-purple-100/90">
                        <CheckCircle2 className="h-4 w-4 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-pink-300 dark:border-pink-500/35 bg-pink-50 dark:bg-pink-950/20 p-4 text-xs leading-relaxed text-pink-950 dark:text-pink-200">
                  <strong className="font-semibold">Precaución metodológica:</strong> {methodDetail.caution}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-5 shadow-xs dark:shadow-none">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                2. Técnicas Cualitativas vs. Cuantitativas
              </h3>
              <p className="text-sm text-slate-600 dark:text-purple-200/75">
                No compiten entre sí: las técnicas cualitativas revelan el porqué y las cuantitativas dimensionan el cuánto.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-purple-200 dark:border-purple-900/50 text-xs font-semibold text-slate-500 dark:text-purple-300/70">
                    <th className="py-3 pr-4">Dimensión</th>
                    <th className="py-3 px-4 text-purple-700 dark:text-purple-300">Investigación Cualitativa</th>
                    <th className="py-3 pl-4 text-pink-700 dark:text-pink-300">Investigación Cuantitativa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 dark:divide-purple-900/40 text-sm">
                  {TECHNIQUE_COMPARISON.map((row) => (
                    <tr key={row.dimension} className="hover:bg-purple-50/60 dark:hover:bg-purple-950/30">
                      <td className="py-3.5 pr-4 font-medium text-slate-950 dark:text-white whitespace-nowrap">{row.dimension}</td>
                      <td className="py-3.5 px-4 text-slate-700 dark:text-purple-100/80 leading-relaxed">{row.cualitativa}</td>
                      <td className="py-3.5 pl-4 text-slate-700 dark:text-purple-100/80 leading-relaxed">{row.cuantitativa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {([SOURCE_TYPES.primarias, SOURCE_TYPES.secundarias] as const).map((src, idx) => (
              <div key={src.title} className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{src.title}</h3>
                  <span className="font-mono text-xs text-slate-500 dark:text-purple-300/70">
                    {idx === 0 ? 'Captura directa' : 'Datos existentes'}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-purple-100/85 leading-relaxed">{src.summary}</p>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-purple-100/80">
                  {src.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2">
                      <span className="text-pink-600 dark:text-pink-400 font-mono">·</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-purple-200/80 dark:border-purple-900/50 space-y-1.5 text-xs">
                  <p className="text-slate-700 dark:text-purple-100/85">
                    <strong className="text-slate-950 dark:text-white">Ventaja:</strong> {src.strengths}
                  </p>
                  <p className="text-slate-500 dark:text-purple-300/70">
                    <strong className="text-slate-800 dark:text-purple-100">Límite:</strong> {src.limits}
                  </p>
                </div>
              </div>
            ))}
          </section>
        </div>
      )}

      {activeTab === 'segmentacion' && (
        <div className="space-y-8">
          <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-5 shadow-xs dark:shadow-none">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Criterios de Segmentación de Mercado</h3>
              <p className="text-sm text-slate-600 dark:text-purple-200/75">
                Divide el mercado heterogéneo en grupos accionables con necesidades y respuestas similares.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SEGMENTATION_PILLARS.map((pillar) => (
                <div key={pillar.name} className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-5 space-y-2.5">
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-slate-950 dark:text-white">
                    <Users className="h-4 w-4 text-purple-600 dark:text-pink-400" />
                    {pillar.name}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-purple-100/85">{pillar.variables}</p>
                  <p className="pt-2 border-t border-purple-200/80 dark:border-purple-900/50 text-xs text-slate-500 dark:text-purple-300/70 leading-relaxed">
                    {pillar.application}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-5 shadow-xs dark:shadow-none">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Comportamiento del Consumidor</h3>
                <p className="text-sm text-slate-600 dark:text-purple-200/75">Preguntas de investigación clave en cada etapa de decisión.</p>
              </div>
              <div className="space-y-3">
                {CONSUMER_JOURNEY_STAGES.map((item) => (
                  <div key={item.stage} className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-slate-950 dark:text-white">{item.stage}</span>
                      <span className="text-xs font-medium text-pink-600 dark:text-pink-400">{item.metric}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-purple-300/70">{item.trigger}</p>
                    <p className="mt-2 text-sm text-slate-800 dark:text-purple-100/90">{item.researchQuestion}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-5 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-5 shadow-xs dark:shadow-none">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Guía Práctica de Entrevistas</h3>
                <p className="text-sm text-slate-600 dark:text-purple-200/75">Cómo evitar preguntas inducidas al investigar.</p>
              </div>
              <div className="space-y-4 text-sm">
                <div className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/70 dark:bg-[#1A0B20] p-4 space-y-2">
                  <div className="text-xs font-semibold text-rose-700 dark:text-rose-400">Evitar pregunta sesgada</div>
                  <p className="text-slate-800 dark:text-purple-100/85">“¿Te gustaría usar nuestra app ecológica para ahorrar tiempo?”</p>
                </div>
                <div className="rounded-xl border border-fuchsia-200 dark:border-fuchsia-500/30 bg-fuchsia-50/70 dark:bg-[#1B0D2B] p-4 space-y-2">
                  <div className="text-xs font-semibold text-fuchsia-700 dark:text-fuchsia-300">Usar pregunta abierta basada en hechos</div>
                  <p className="text-slate-800 dark:text-purple-100/90">
                    “Cuéntame la última vez que compraste este tipo de producto: ¿qué pasos seguiste y qué fue lo más lento o incómodo?”
                  </p>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-purple-200/75 pt-2">
                  <li>· Escucha más de lo que hablas (regla 80% entrevistado / 20% moderador).</li>
                  <li>· Pregunta por comportamientos pasados reales, no por promesas futuras.</li>
                  <li>· Registra citas textuales antes de resumirlas.</li>
                </ul>
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 shadow-xs dark:shadow-none">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Comparador Interactivo de Competencia (Escala 1–10)
                </h3>
                <p className="text-sm text-slate-600 dark:text-purple-200/75">
                  Ajusta los puntajes ilustrativos de tu marca y competidores para visualizar brechas estratégicas.
                </p>
              </div>
              <span className="text-xs text-slate-500 dark:text-purple-300/70">Datos editables de práctica</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-4">
                {competitors.map((comp, idx) => (
                  <div key={comp.nombre} className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4 space-y-3">
                    <div className="text-sm font-semibold text-slate-950 dark:text-white">{comp.nombre}</div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      {(
                        [
                          ['calidad', 'Calidad'],
                          ['precioCompetitivo', 'Competitividad Precio'],
                          ['experienciaDigital', 'Experiencia Digital'],
                          ['cobertura', 'Cobertura Canal'],
                        ] as const
                      ).map(([field, label]) => (
                        <label key={field} className="block space-y-1">
                          <div className="flex justify-between text-slate-600 dark:text-purple-200/75">
                            <span>{label}</span>
                            <span className="font-mono font-semibold text-slate-950 dark:text-white tabular-nums">{comp[field]}/10</span>
                          </div>
                          <input
                            type="range"
                            min={1}
                            max={10}
                            value={comp[field]}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setCompetitors((prev) =>
                                prev.map((item, i) => (i === idx ? { ...item, [field]: val } : item)),
                              );
                            }}
                            className="w-full accent-purple-600 dark:accent-pink-500 cursor-pointer"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-6 h-80 rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/30 dark:bg-[#0F081F] p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      {
                        atributo: 'Calidad',
                        Propuesta: competitors[0].calidad,
                        Lider: competitors[1].calidad,
                        BajoCosto: competitors[2].calidad,
                      },
                      {
                        atributo: 'Precio Comp.',
                        Propuesta: competitors[0].precioCompetitivo,
                        Lider: competitors[1].precioCompetitivo,
                        BajoCosto: competitors[2].precioCompetitivo,
                      },
                      {
                        atributo: 'Exp. Digital',
                        Propuesta: competitors[0].experienciaDigital,
                        Lider: competitors[1].experienciaDigital,
                        BajoCosto: competitors[2].experienciaDigital,
                      },
                      {
                        atributo: 'Cobertura',
                        Propuesta: competitors[0].cobertura,
                        Lider: competitors[1].cobertura,
                        BajoCosto: competitors[2].cobertura,
                      },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                    <XAxis dataKey="atributo" stroke={chartColors.axis} fontSize={12} />
                    <YAxis domain={[0, 10]} stroke={chartColors.axis} fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: chartColors.tooltipBg,
                        borderColor: chartColors.tooltipBorder,
                        color: chartColors.tooltipText,
                        borderRadius: 8,
                      }}
                    />
                    <Bar dataKey="Propuesta" name="Tu Propuesta" fill="#9333EA" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Lider" name="Líder Tradicional" fill="#EC4899" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="BajoCosto" name="Alternativa Bajo Costo" fill="#C026D3" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'encuestas' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-5 shadow-xs dark:shadow-none">
            <div className="lg:col-span-6 space-y-1.5">
              <label htmlFor="survey-select" className="text-xs font-medium text-slate-500 dark:text-purple-300/70">
                Encuesta activa para analizar o responder
              </label>
              <select
                id="survey-select"
                value={activeSurvey?.id ?? ''}
                onChange={(e) => setSelectedSurveyId(e.target.value)}
                className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
              >
                {surveys.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.responses.length} respuestas)
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center justify-start lg:justify-end gap-2">
              <div className="flex rounded-lg border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-[#0F081F] p-1">
                {(
                  [
                    { id: 'analizar', label: 'Analizar Datos' },
                    { id: 'responder', label: 'Responder Encuesta' },
                    { id: 'crear', label: 'Crear Nueva' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSurveyTab(t.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      surveyTab === t.id
                        ? 'bg-purple-600 text-white'
                        : 'text-slate-600 dark:text-purple-200/75 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {activeSurvey && surveyTab === 'analizar' && activeSurvey.responses.length > 0 && (
                <button
                  type="button"
                  onClick={handleSendSurveyToAI}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-pink-500 whitespace-nowrap shrink-0"
                >
                  Interpretar con IA
                </button>
              )}
            </div>
          </div>

          {surveyTab === 'analizar' && activeSurvey && (
            <div className="space-y-6">
              <div className="rounded-xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-xs dark:shadow-none">
                <div>
                  <div className="text-xs text-slate-500 dark:text-purple-300/70">
                    Objetivo: {activeSurvey.objective} <span aria-hidden="true">·</span>{' '}
                    {activeSurvey.isExampleData
                      ? 'Conjunto de datos de ejemplo para práctica educativa'
                      : 'Encuesta creada en sesión local'}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">{activeSurvey.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-purple-100/80">{activeSurvey.description}</p>
                </div>
                <div className="rounded-xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-[#0F081F] px-5 py-3 text-right shrink-0">
                  <div className="text-xs text-slate-500 dark:text-purple-300/70">Muestra registrada</div>
                  <div className="font-mono text-2xl font-bold text-slate-950 dark:text-white tabular-nums">
                    n = {activeSurvey.responses.length}
                  </div>
                </div>
              </div>

              {activeSurvey.responses.length === 0 ? (
                <div className="rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26] p-10 text-center space-y-3">
                  <ClipboardList className="mx-auto h-8 w-8 text-purple-600 dark:text-pink-400" />
                  <h4 className="font-display text-lg font-semibold text-slate-950 dark:text-white">Esta encuesta aún no tiene respuestas</h4>
                  <p className="mx-auto max-w-md text-sm text-slate-600 dark:text-purple-200/75">
                    Cambia a la pestaña “Responder Encuesta” para capturar los primeros datos y observar los gráficos estadísticos en vivo.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSurveyTab('responder')}
                    className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white hover:from-purple-500 hover:to-pink-500"
                  >
                    Capturar primera respuesta
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {activeSurvey.questions.map((q, qIdx) => {
                    if (q.type === 'multiple' && q.options) {
                      const chartData = q.options.map((opt) => {
                        const count = activeSurvey.responses.filter((r) => r.answers[q.id] === opt).length;
                        const pct = Math.round((count / activeSurvey.responses.length) * 100);
                        return { opcion: opt, respuestas: count, porcentaje: pct };
                      });
                      return (
                        <div key={q.id} className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
                          <div className="text-xs font-mono text-purple-600 dark:text-purple-400">Pregunta {qIdx + 1} · Opción múltiple</div>
                          <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">{q.prompt}</h4>
                          <div className="h-56">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                                <XAxis type="number" stroke={chartColors.axis} fontSize={12} allowDecimals={false} />
                                <YAxis type="category" dataKey="opcion" width={145} stroke={chartColors.categoryAxis} fontSize={11} />
                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: chartColors.tooltipBg,
                                    borderColor: chartColors.tooltipBorder,
                                    color: chartColors.tooltipText,
                                    borderRadius: 8,
                                  }}
                                  formatter={(value: unknown, _name: unknown, props: { payload?: { porcentaje?: number } }) => [
                                    `${value} votos (${props?.payload?.porcentaje ?? 0}%)`,
                                    'Frecuencia',
                                  ]}
                                />
                                <Bar dataKey="respuestas" fill="#9333EA" radius={[0, 4, 4, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      );
                    }

                    if (q.type === 'likert') {
                      const values = activeSurvey.responses
                        .map((r) => Number(r.answers[q.id]))
                        .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 5);
                      const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
                      const variance = values.length
                        ? values.reduce((acc, v) => acc + Math.pow(v - avg, 2), 0) / values.length
                        : 0;
                      const stdDev = Math.sqrt(variance);
                      const dist = [1, 2, 3, 4, 5].map((score) => ({
                        puntaje: `Nivel ${score}`,
                        cantidad: values.filter((v) => v === score).length,
                      }));

                      return (
                        <div key={q.id} className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono text-pink-600 dark:text-pink-400">Pregunta {qIdx + 1} · Escala Likert 1–5</span>
                            <span className="font-mono text-xs text-slate-600 dark:text-purple-200 tabular-nums">
                              Media: {avg.toFixed(2)} · σ: {stdDev.toFixed(2)}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">{q.prompt}</h4>
                          <div className="h-56">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={dist}>
                                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                                <XAxis dataKey="puntaje" stroke={chartColors.axis} fontSize={12} />
                                <YAxis stroke={chartColors.axis} fontSize={12} allowDecimals={false} />
                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: chartColors.tooltipBg,
                                    borderColor: chartColors.tooltipBorder,
                                    color: chartColors.tooltipText,
                                    borderRadius: 8,
                                  }}
                                />
                                <Bar dataKey="cantidad" name="Respuestas" fill="#EC4899" radius={[4, 4, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={q.id} className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
                        <div className="text-xs font-mono text-slate-500 dark:text-purple-300/70">Pregunta {qIdx + 1} · Cualitativa abierta</div>
                        <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">{q.prompt}</h4>
                        <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                          {activeSurvey.responses.map((r) => (
                            <div key={r.id} className="rounded-lg border border-purple-200/70 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-3 text-xs">
                              <div className="text-purple-700 dark:text-pink-400 font-medium">{r.segment}</div>
                              <p className="mt-1 text-slate-700 dark:text-purple-100/85 leading-relaxed">{String(r.answers[q.id] ?? '')}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {surveyTab === 'responder' && activeSurvey && (
            <div className="rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 max-w-3xl shadow-xs dark:shadow-none">
              <div>
                <div className="text-xs font-medium text-pink-600 dark:text-pink-400">Simulación de Trabajo de Campo</div>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">{activeSurvey.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/75">
                  Completa las respuestas para incorporar un nuevo registro real a la base estadística de esta encuesta.
                </p>
              </div>

              <div>
                <label htmlFor="resp-segment" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1.5">
                  Segmento del participante
                </label>
                <input
                  id="resp-segment"
                  type="text"
                  value={respondentSegment}
                  onChange={(e) => setRespondentSegment(e.target.value)}
                  className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
                  placeholder="Ej. Profesional Joven, Comprador PyME..."
                />
              </div>

              <div className="space-y-5">
                {activeSurvey.questions.map((q, idx) => (
                  <div key={q.id} className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-950 dark:text-white">
                      {idx + 1}. {q.prompt}
                    </div>

                    {q.type === 'multiple' && q.options && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const selected = (responseDraft[q.id] ?? q.options?.[0]) === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setResponseDraft((prev) => ({ ...prev, [q.id]: opt }))}
                              className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                                selected
                                  ? 'border-pink-500 bg-pink-50 dark:bg-pink-600/20 text-purple-950 dark:text-white'
                                  : 'border-purple-200 dark:border-purple-900/50 bg-white dark:bg-[#150C2B] text-slate-700 dark:text-purple-200/80 hover:border-purple-300 dark:hover:border-purple-700'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'likert' && (
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((num) => {
                          const current = Number(responseDraft[q.id] ?? 3);
                          return (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setResponseDraft((prev) => ({ ...prev, [q.id]: num }))}
                              className={`flex-1 rounded-lg py-2 text-sm font-mono font-semibold transition-colors ${
                                current === num
                                  ? 'bg-pink-600 text-white'
                                  : 'border border-purple-200 dark:border-purple-900/50 bg-white dark:bg-[#150C2B] text-slate-700 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-[#1E113A]'
                              }`}
                            >
                              {num}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'text' && (
                      <textarea
                        rows={2}
                        value={String(responseDraft[q.id] ?? '')}
                        onChange={(e) => setResponseDraft((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Escribe una observación abierta..."
                        className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#150C2B] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleSubmitSurveyResponse}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-purple-500 hover:to-pink-500"
                >
                  <Send className="h-4 w-4" />
                  Guardar respuesta y actualizar gráficos
                </button>
                {responseSuccess && (
                  <span className="text-xs font-medium text-fuchsia-700 dark:text-pink-400">
                    Respuesta registrada correctamente. Cambia a “Analizar Datos” para verla reflejada.
                  </span>
                )}
              </div>
            </div>
          )}

          {surveyTab === 'crear' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-5 shadow-xs dark:shadow-none">
                <div className="flex items-center gap-2 text-xs font-medium text-purple-600 dark:text-pink-400">
                  <Layers className="h-4 w-4" />
                  Diseñador de Cuestionarios
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Crear nueva encuesta</h3>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="new-survey-title" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                      Título de la investigación
                    </label>
                    <input
                      id="new-survey-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Ej. Estudio de aceptación de suscripción mensual"
                      className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="new-survey-obj" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                        Enfoque metodológico
                      </label>
                      <select
                        id="new-survey-obj"
                        value={newObjective}
                        onChange={(e) => setNewObjective(e.target.value as 'Exploratoria' | 'Descriptiva' | 'Causal')}
                        className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
                      >
                        <option value="Exploratoria">Exploratoria</option>
                        <option value="Descriptiva">Descriptiva</option>
                        <option value="Causal">Causal</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="new-survey-desc" className="block text-xs font-medium text-slate-700 dark:text-purple-200 mb-1">
                        Descripción breve
                      </label>
                      <input
                        id="new-survey-desc"
                        type="text"
                        value={newDescription}
                        onChange={(e) => setNewDescription(e.target.value)}
                        placeholder="Público objetivo y propósito..."
                        className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-4 space-y-3">
                  <div className="text-xs font-semibold text-slate-950 dark:text-white">Agregar pregunta al cuestionario</div>
                  <input
                    type="text"
                    value={draftPrompt}
                    onChange={(e) => setDraftPrompt(e.target.value)}
                    placeholder="Enunciado de la pregunta..."
                    className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#150C2B] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-pink-500 focus:outline-none"
                  />
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={draftType}
                      onChange={(e) => setDraftType(e.target.value as QuestionType)}
                      className="rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#150C2B] px-3 py-2 text-xs text-slate-900 dark:text-white"
                    >
                      <option value="multiple">Opción múltiple</option>
                      <option value="likert">Escala Likert (1–5)</option>
                      <option value="text">Respuesta abierta</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddDraftQuestion}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-purple-100 dark:bg-purple-900/50 px-3.5 py-2 text-xs font-semibold text-purple-900 dark:text-white hover:bg-purple-200 dark:hover:bg-purple-800/70"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Añadir pregunta
                    </button>
                  </div>
                  {draftType === 'multiple' && (
                    <input
                      type="text"
                      value={draftOptionsText}
                      onChange={(e) => setDraftOptionsText(e.target.value)}
                      placeholder="Opciones separadas por coma"
                      className="w-full rounded-lg border border-purple-300 dark:border-purple-800 bg-white dark:bg-[#150C2B] px-3 py-2 text-xs text-slate-700 dark:text-purple-100"
                    />
                  )}
                </div>

                {createError && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{createError}</p>}

                <button
                  type="button"
                  onClick={handleCreateSurvey}
                  className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-purple-500 hover:to-pink-500"
                >
                  Guardar encuesta y comenzar a recolectar
                </button>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 space-y-4 shadow-xs dark:shadow-none">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">Vista previa de preguntas</h4>
                  <span className="font-mono text-xs text-slate-500 dark:text-purple-300/70 tabular-nums">{newQuestions.length} ítems</span>
                </div>
                <div className="space-y-2.5">
                  {newQuestions.map((q, i) => (
                    <div key={q.id} className="flex items-start justify-between gap-3 rounded-xl border border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] p-3.5">
                      <div>
                        <div className="text-xs font-mono text-purple-600 dark:text-pink-400">
                          #{i + 1} · {q.type === 'multiple' ? 'Múltiple' : q.type === 'likert' ? 'Likert 1–5' : 'Abierta'}
                        </div>
                        <div className="mt-1 text-sm text-slate-900 dark:text-white">{q.prompt}</div>
                        {q.options && (
                          <div className="mt-1 text-xs text-slate-500 dark:text-purple-300/70">{q.options.join(' · ')}</div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setNewQuestions((prev) => prev.filter((item) => item.id !== q.id))}
                        className="p-1.5 text-slate-400 hover:text-rose-600 dark:text-purple-300/50 dark:hover:text-rose-400"
                        aria-label="Eliminar pregunta"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
