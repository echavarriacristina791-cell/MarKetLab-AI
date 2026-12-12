import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BrainCircuit,
  Compass,
  FlaskConical,
  Home,
  Lightbulb,
  Moon,
  Newspaper,
  SlidersHorizontal,
  Sun,
  Trophy,
} from 'lucide-react';
import { EXAMPLE_SURVEYS } from './data/educationalData';
import type { SectionId, Survey } from './types/marketlab';
import { Navbar } from './components/Navbar';
import { HeroOverview } from './components/HeroOverview';
import { ScienceTechSection } from './components/ScienceTechSection';
import { ResearchCenterSection } from './components/ResearchCenterSection';
import { NewsRadarSection } from './components/NewsRadarSection';
import { AIAssistantSection } from './components/AIAssistantSection';
import { StrategySimulatorSection } from './components/StrategySimulatorSection';
import { InnovationLabSection } from './components/InnovationLabSection';
import { ChallengesSection } from './components/ChallengesSection';
import { KnowledgePanelSection } from './components/KnowledgePanelSection';
import { ShootingCartsBackdrop } from './components/ShootingCartsBackdrop';

const SURVEYS_STORAGE_KEY = 'marketlab_ai_surveys_v1';
const CHALLENGES_STORAGE_KEY = 'marketlab_ai_challenges_v1';
const THEME_STORAGE_KEY = 'marketlab_ai_theme_v1';

const WORKSPACE_TABS: Array<{ id: SectionId; label: string; icon: typeof Home }> = [
  { id: 'portada', label: 'Portada', icon: Home },
  { id: 'ciencia', label: 'Ciencia y Tecnología', icon: FlaskConical },
  { id: 'investigacion', label: 'Investigación y Encuestas', icon: Compass },
  { id: 'radar', label: 'Radar de Noticias', icon: Newspaper },
  { id: 'ia', label: 'Analizador y Asistente IA', icon: BrainCircuit },
  { id: 'simulador', label: 'Simulador Comercial', icon: SlidersHorizontal },
  { id: 'innovacion', label: 'Innovación', icon: Lightbulb },
  { id: 'desafios', label: 'Desafíos', icon: Trophy },
  { id: 'conocimiento', label: 'Panel de Conocimiento', icon: BarChart3 },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('portada');
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [pendingAnalysis, setPendingAnalysis] = useState<{ title: string; text: string } | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage error
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const [surveys, setSurveys] = useState<Survey[]>(() => {
    try {
      const saved = localStorage.getItem(SURVEYS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Survey[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default educational surveys
    }
    return EXAMPLE_SURVEYS;
  });

  const [challengeAnswers, setChallengeAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(CHALLENGES_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Record<string, string>;
    } catch {
      // Ignore storage error
    }
    return {};
  });

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (active) setAiConfigured(Boolean(data.aiConfigured));
      })
      .catch(() => {
        if (active) setAiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SURVEYS_STORAGE_KEY, JSON.stringify(surveys));
    } catch {
      // Ignore quota errors
    }
  }, [surveys]);

  useEffect(() => {
    try {
      localStorage.setItem(CHALLENGES_STORAGE_KEY, JSON.stringify(challengeAnswers));
    } catch {
      // Ignore quota errors
    }
  }, [challengeAnswers]);

  const handleAddSurvey = (survey: Survey) => {
    setSurveys((prev) => [survey, ...prev]);
  };

  const handleAddResponse = (surveyId: string, segment: string, answers: Record<string, string | number>) => {
    setSurveys((prev) =>
      prev.map((s) => {
        if (s.id !== surveyId) return s;
        return {
          ...s,
          responses: [
            ...s.responses,
            {
              id: `resp-${Date.now()}`,
              submittedAt: new Date().toISOString().slice(0, 10),
              segment: segment.trim() || 'General',
              answers,
            },
          ],
        };
      }),
    );
  };

  const handleAnalyzeWithAI = useCallback((title: string, text: string) => {
    setPendingAnalysis({ title, text });
    setActiveSection('ia');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearPendingAnalysis = useCallback(() => {
    setPendingAnalysis(null);
  }, []);

  const handleSelectChallengeAnswer = (challengeId: string, optionId: string) => {
    setChallengeAnswers((prev) => ({ ...prev, [challengeId]: optionId }));
  };

  const handleResetChallenges = () => {
    setChallengeAnswers({});
  };

  const isDark = theme === 'dark';

  return (
    <div className="marketlab-backdrop relative isolate min-h-screen flex flex-col text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Carritos de mercado volando como estrellas fugaces en todo el fondo */}
      <ShootingCartsBackdrop />

      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Workspace Module Switcher + Theme Switcher Strip */}
      <div className="relative z-20 border-b border-purple-200/80 dark:border-purple-900/50 bg-white/75 dark:bg-[#0F081E]/80 backdrop-blur-md transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-2.5">
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
              role="tablist"
              aria-label="Módulos de MARKETLAB AI"
            >
              {WORKSPACE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSection(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-purple-200/75 hover:bg-purple-100/70 dark:hover:bg-purple-900/40 hover:text-purple-950 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              className="hidden sm:flex items-center gap-1 rounded-lg border border-purple-200 dark:border-purple-900/60 bg-purple-50/80 dark:bg-[#0B0615] p-1 shrink-0"
              role="group"
              aria-label="Cambiar tema visual"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'light'
                    ? 'bg-white text-purple-950 shadow-xs'
                    : 'text-purple-300/70 hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5 text-pink-500" />
                Claro
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'dark'
                    ? 'bg-purple-800/80 text-white shadow-xs'
                    : 'text-slate-600 hover:text-purple-950'
                }`}
              >
                <Moon className="h-3.5 w-3.5 text-pink-400" />
                Oscuro
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="relative z-10 isolate flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 overflow-x-clip">
        {/* Auroras suaves locales dentro del contenedor principal */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <div className="marketlab-glint absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-purple-400/22 dark:bg-purple-600/26 blur-3xl" />
          <div className="marketlab-glint absolute top-1/3 -right-12 h-80 w-80 rounded-full bg-pink-400/20 dark:bg-pink-600/24 blur-3xl [animation-delay:2s]" />
          <div className="marketlab-glint absolute bottom-12 left-10 h-64 w-64 rounded-full bg-fuchsia-400/18 dark:bg-fuchsia-600/22 blur-3xl [animation-delay:4s]" />
        </div>

        <div className="relative z-10">
          {activeSection === 'portada' && (
            <HeroOverview onNavigate={setActiveSection} aiConfigured={aiConfigured} />
          )}
          {activeSection === 'ciencia' && <ScienceTechSection />}
          {activeSection === 'investigacion' && (
            <ResearchCenterSection
              surveys={surveys}
              onAddSurvey={handleAddSurvey}
              onAddResponse={handleAddResponse}
              onAnalyzeWithAI={handleAnalyzeWithAI}
              isDark={isDark}
            />
          )}
          {activeSection === 'radar' && <NewsRadarSection aiConfigured={aiConfigured} />}
          {activeSection === 'ia' && (
            <AIAssistantSection
              aiConfigured={aiConfigured}
              pendingAnalysis={pendingAnalysis}
              onClearPendingAnalysis={handleClearPendingAnalysis}
            />
          )}
          {activeSection === 'simulador' && (
            <StrategySimulatorSection onAnalyzeWithAI={handleAnalyzeWithAI} isDark={isDark} />
          )}
          {activeSection === 'innovacion' && (
            <InnovationLabSection onAnalyzeWithAI={handleAnalyzeWithAI} />
          )}
          {activeSection === 'desafios' && (
            <ChallengesSection
              answers={challengeAnswers}
              onSelectAnswer={handleSelectChallengeAnswer}
              onResetChallenges={handleResetChallenges}
            />
          )}
          {activeSection === 'conocimiento' && <KnowledgePanelSection surveys={surveys} isDark={isDark} />}
        </div>
      </main>

      <footer className="relative z-10 border-t border-purple-200/80 dark:border-purple-900/50 bg-white/80 dark:bg-[#0A0514]/85 backdrop-blur-md transition-colors">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-purple-200/70">
          <div>
            <strong className="font-display text-slate-950 dark:text-white">MARKETLAB AI</strong> · Laboratorio Inteligente de Mercadeo
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Plataforma educativa de investigación y estrategia</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={toggleTheme}
              className="font-medium text-purple-600 dark:text-pink-400 hover:underline"
            >
              {theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                setActiveSection('radar');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-pink-600 dark:text-purple-300 hover:underline"
            >
              Política de fuentes verificables
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
