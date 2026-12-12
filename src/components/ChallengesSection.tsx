import { useState } from 'react';
import { CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { INTERACTIVE_CHALLENGES } from '../data/educationalData';

interface ChallengesSectionProps {
  answers: Record<string, string>;
  onSelectAnswer: (challengeId: string, optionId: string) => void;
  onResetChallenges: () => void;
}

export function ChallengesSection({
  answers,
  onSelectAnswer,
  onResetChallenges,
}: ChallengesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = INTERACTIVE_CHALLENGES[activeIndex];
  const selectedOptionId = answers[current.id];
  const selectedOption = current.options.find((o) => o.id === selectedOptionId);

  const completedCount = INTERACTIVE_CHALLENGES.filter((c) => Boolean(answers[c.id])).length;
  const correctCount = INTERACTIVE_CHALLENGES.filter((c) => {
    const chosen = answers[c.id];
    return c.options.some((o) => o.id === chosen && o.isCorrect);
  }).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-purple-200 dark:border-purple-900/50 pb-6">
        <div>
          <div className="text-xs font-medium text-pink-600 dark:text-pink-400">
            Desafíos Interactivos <span aria-hidden="true">·</span> Toma de Decisiones Basada en Evidencia
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Casos prácticos de investigación y estrategia comercial
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-xl border border-purple-200 dark:border-purple-900/60 bg-white dark:bg-[#130A26] px-4 py-2 text-xs font-mono text-slate-800 dark:text-purple-100 tabular-nums shadow-xs dark:shadow-none">
            <Trophy className="inline h-3.5 w-3.5 text-pink-600 dark:text-pink-400 mr-1.5" />
            Aciertos: {correctCount} / {INTERACTIVE_CHALLENGES.length} ({completedCount} respondidos)
          </div>
          <button
            type="button"
            onClick={onResetChallenges}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 dark:border-purple-900/60 bg-white dark:bg-[#130A26] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-[#1C1036] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {INTERACTIVE_CHALLENGES.map((ch, idx) => {
            const chosen = answers[ch.id];
            const isCorrect = ch.options.some((o) => o.id === chosen && o.isCorrect);
            const isActive = activeIndex === idx;

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  isActive
                    ? 'border-pink-500 bg-purple-50 dark:bg-purple-600/20'
                    : 'border-purple-200/80 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 hover:border-purple-300 dark:hover:border-purple-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-purple-300/70">
                  <span>
                    {ch.category} <span aria-hidden="true">·</span> {ch.difficulty}
                  </span>
                  {chosen &&
                    (isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-fuchsia-600 dark:text-pink-400 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                    ))}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-950 dark:text-white">{ch.title}</div>
              </button>
            );
          })}
        </aside>

        <section className="lg:col-span-8 rounded-2xl border border-purple-200/90 dark:border-purple-900/50 bg-white/90 dark:bg-[#130A26]/90 p-6 sm:p-8 space-y-6 shadow-xs dark:shadow-none">
          <div className="space-y-2">
            <div className="text-xs font-medium text-purple-600 dark:text-pink-400">
              Caso {activeIndex + 1} de {INTERACTIVE_CHALLENGES.length} <span aria-hidden="true">·</span> {current.category}{' '}
              <span aria-hidden="true">·</span> {current.difficulty}
            </div>
            <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">{current.title}</h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-purple-100/85">{current.scenario}</p>
          </div>

          <div className="border-t border-purple-200 dark:border-purple-900/50 pt-5 space-y-3">
            <div className="text-sm font-semibold text-slate-950 dark:text-white">{current.question}</div>
            <div className="space-y-2.5">
              {current.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let borderStyle =
                  'border-purple-200/80 dark:border-purple-900/50 bg-purple-50/40 dark:bg-[#0F081F] text-slate-800 dark:text-purple-100 hover:border-pink-400 dark:hover:border-pink-500/60';
                if (selectedOptionId) {
                  if (opt.isCorrect) {
                    borderStyle =
                      'border-fuchsia-400 dark:border-pink-500/70 bg-fuchsia-50 dark:bg-pink-950/30 text-purple-950 dark:text-white';
                  } else if (isSelected && !opt.isCorrect) {
                    borderStyle =
                      'border-rose-400 dark:border-rose-500/60 bg-rose-50 dark:bg-rose-950/25 text-rose-950 dark:text-white';
                  } else {
                    borderStyle =
                      'border-purple-200/60 dark:border-purple-900/40 bg-purple-50/20 dark:bg-[#0F081F]/60 text-slate-500 dark:text-purple-300/50';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectAnswer(current.id, opt.id)}
                    className={`w-full rounded-xl border p-4 text-left text-sm leading-relaxed transition-colors ${borderStyle}`}
                  >
                    <span className="font-mono text-xs font-semibold uppercase mr-2.5 text-purple-600 dark:text-pink-400">
                      {opt.id})
                    </span>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedOption && (
            <div
              className={`rounded-xl border p-4 text-sm leading-relaxed ${
                selectedOption.isCorrect
                  ? 'border-fuchsia-300 dark:border-pink-500/40 bg-fuchsia-50 dark:bg-pink-950/25 text-purple-950 dark:text-pink-100'
                  : 'border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-950/20 text-rose-950 dark:text-rose-200'
              }`}
            >
              <div className="font-semibold mb-1">
                {selectedOption.isCorrect ? 'Decisión acertada' : 'Oportunidad de mejora metodológica'}
              </div>
              <p className="text-xs sm:text-sm">{selectedOption.explanation}</p>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="rounded-lg border border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-[#0F081F] px-4 py-2 text-xs font-semibold text-slate-800 dark:text-purple-100 disabled:opacity-40"
            >
              Caso anterior
            </button>
            <button
              type="button"
              disabled={activeIndex === INTERACTIVE_CHALLENGES.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(INTERACTIVE_CHALLENGES.length - 1, i + 1))}
              className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white hover:from-purple-500 hover:to-pink-500 disabled:opacity-40"
            >
              Siguiente caso
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
