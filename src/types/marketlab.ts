export type SectionId =
  | 'portada'
  | 'ciencia'
  | 'investigacion'
  | 'radar'
  | 'ia'
  | 'simulador'
  | 'innovacion'
  | 'desafios'
  | 'conocimiento';

export type QuestionType = 'multiple' | 'likert' | 'text';

export interface SurveyQuestion {
  id: string;
  prompt: string;
  type: QuestionType;
  options?: string[];
}

export interface SurveyResponseRecord {
  id: string;
  submittedAt: string;
  segment: string;
  answers: Record<string, string | number>;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  objective: 'Exploratoria' | 'Descriptiva' | 'Causal';
  isExampleData: boolean;
  createdAt: string;
  questions: SurveyQuestion[];
  responses: SurveyResponseRecord[];
}

export interface StrategyParameters {
  productQuality: number; // 1 - 10
  priceIndex: number; // 70 - 150 (100 = precio promedio de mercado)
  promotionIntensity: number; // 0 - 40 (% descuento o incentivo)
  distributionChannels: 'directo' | 'retail' | 'marketplace' | 'omnicanal';
  adSpendMonthly: number; // USD 1000 - 25000
  adMixDigitalRatio: number; // 0 - 100 (% digital vs medios tradicionales/PR)
}

export interface SimulationMetrics {
  projectedUnits: number;
  projectedRevenue: number;
  grossMarginPct: number;
  netOperatingProfit: number;
  cacUsd: number;
  estimatedRetentionPct: number;
  roiPct: number;
  monthlySeries: Array<{
    mes: string;
    ingresos: number;
    costos: number;
    utilidad: number;
    demanda: number;
  }>;
}

export interface InnovationCanvasData {
  projectName: string;
  targetSegment: string;
  customerProblem: string;
  valueProposition: string;
  techEnabler: string;
  validationHypothesis: string;
  primaryMetric: string;
  methodology: 'Design Thinking' | 'Jobs-to-be-Done' | 'Lean Startup' | 'Océano Azul';
}

export interface ChallengeItem {
  id: string;
  category: string;
  difficulty: 'Fundamental' | 'Intermedio' | 'Avanzado';
  title: string;
  scenario: string;
  question: string;
  options: Array<{
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }>;
}

export interface NewsSource {
  title: string;
  uri: string;
}

export interface StructuredAIAnalysis {
  resumenEjecutivo: string;
  hallazgosClave: string[];
  riesgosYSesgos: string[];
  recomendacionesAccionables: string[];
  siguientePasoInvestigacion: string;
}
