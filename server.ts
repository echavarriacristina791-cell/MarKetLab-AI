import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return key;
}

function createAiClient(): GoogleGenAI | null {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function classifyGeminiError(err: unknown): { status: number; message: string; configNote: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403') || lower.includes('401')) {
    return {
      status: 403,
      message: 'La clave configurada para el modelo de IA no es válida o no tiene permisos activos.',
      configNote: 'Verifica la variable GEMINI_API_KEY en el panel Settings > Secrets de AI Studio.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message: 'Se alcanzó temporalmente el límite de solicitudes del modelo de IA.',
      configNote: 'Espera unos segundos antes de reintentar o revisa tu cuota en Settings > Secrets.',
    };
  }
  if (lower.includes('fetch failed') || lower.includes('enotfound') || lower.includes('network') || lower.includes('econnrefused')) {
    return {
      status: 503,
      message: 'No fue posible establecer conexión de red con el servicio de IA en este momento.',
      configNote: 'Comprueba tu conexión a internet o usa los modos de ejemplo sin conexión.',
    };
  }

  return {
    status: 500,
    message: 'Ocurrió un error al procesar la solicitud con el modelo de IA.',
    configNote: raw,
  };
}

app.get('/api/health', (_req, res) => {
  const configured = Boolean(getConfiguredApiKey());
  res.json({
    ok: true,
    aiConfigured: configured,
    model: 'gemini-4-hydrogen',
  });
});

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

app.post('/api/ai/chat', async (req, res) => {
  const ai = createAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'El asistente de IA requiere una clave de modelo activa en el servidor.',
      configRequired: 'Configura la variable de entorno GEMINI_API_KEY en el panel Settings > Secrets para habilitar las respuestas empresariales en tiempo real.',
    });
    return;
  }

  const { messages, context } = req.body as {
    messages?: ChatMessageInput[];
    context?: string;
  };

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Debes enviar al menos un mensaje para consultar al asistente.' });
    return;
  }

  const sanitizedMessages = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim().length > 0)
    .slice(-12);

  if (sanitizedMessages.length === 0) {
    res.status(400).json({ error: 'El mensaje está vacío.' });
    return;
  }

  const systemInstruction = [
    'Eres el Asistente Empresarial y Metodológico de MARKETLAB AI (Laboratorio Inteligente de Mercadeo).',
    'Responde siempre en español claro, preciso, educativo y profesional.',
    'Especialidades: investigación de mercados (exploratoria, descriptiva, causal), diseño de encuestas y entrevistas, estadística aplicada, segmentación de consumidores, análisis competitivo, estrategia comercial (producto, precio, plaza/distribución, promoción y publicidad) e innovación.',
    'Reglas de honestidad rigorosa:',
    '1. No inventes cifras históricas, estudios reales no verificados ni noticias recientes.',
    '2. Cuando propongas escenarios numéricos ilustrativos, indícalo explícitamente como "ejemplo ilustrativo" o "escenario hipotético".',
    '3. Estructura tus respuestas con viñetas claras, fórmulas simples si ayudan y pasos accionables para estudiantes y equipos comerciales.',
    context ? `Contexto actual del usuario en la plataforma: ${context}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const contents = sanitizedMessages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text.slice(0, 4000) }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
      },
    });

    res.json({
      reply: response.text ?? 'No se generó texto de respuesta.',
    });
  } catch (err) {
    const info = classifyGeminiError(err);
    res.status(info.status).json({
      error: info.message,
      configRequired: info.configNote,
    });
  }
});

app.post('/api/ai/analyze', async (req, res) => {
  const ai = createAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'El Analizador Inteligente requiere conexión configurada al modelo de IA.',
      configRequired: 'Agrega GEMINI_API_KEY en Settings > Secrets. Mientras tanto, puedes usar el análisis estadístico local sobre tus encuestas y datos de ejemplo.',
    });
    return;
  }

  const { mode, title, inputText } = req.body as {
    mode?: string;
    title?: string;
    inputText?: string;
  };

  if (!inputText || typeof inputText !== 'string' || inputText.trim().length < 15) {
    res.status(400).json({
      error: 'Ingresa al menos 15 caracteres de datos, hallazgos o contexto comercial para realizar el análisis.',
    });
    return;
  }

  const analysisType = mode === 'innovation' ? 'propuesta de innovación' : mode === 'strategy' ? 'estrategia comercial' : 'datos e investigación de mercados';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Analiza la siguiente ${analysisType} titulada "${title ?? 'Caso sin título'}":\n\n${inputText.slice(0, 6000)}`,
      config: {
        systemInstruction:
          'Eres un director senior de investigación de mercados y estrategia comercial en MARKETLAB AI. Responde exclusivamente en español, basándote únicamente en la información provista por el usuario sin inventar métricas externas.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            resumenEjecutivo: {
              type: Type.STRING,
              description: 'Síntesis clara en 2-3 oraciones de la situación o hallazgo principal.',
            },
            hallazgosClave: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Entre 3 y 4 hallazgos objetivos extraídos de los datos.',
            },
            riesgosYSesgos: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Entre 2 y 3 riesgos estratégicos o sesgos metodológicos a vigilar.',
            },
            recomendacionesAccionables: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Entre 3 y 4 acciones concretas de mercadeo, producto, precio o investigación.',
            },
            siguientePasoInvestigacion: {
              type: Type.STRING,
              description: 'Recomendación metodológica concreta (exploratoria, descriptiva o causal) para validar el siguiente paso.',
            },
          },
          required: [
            'resumenEjecutivo',
            'hallazgosClave',
            'riesgosYSesgos',
            'recomendacionesAccionables',
            'siguientePasoInvestigacion',
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({ analysis: parsed });
  } catch (err) {
    const info = classifyGeminiError(err);
    res.status(info.status).json({
      error: info.message,
      configRequired: info.configNote,
    });
  }
});

app.post('/api/news-radar', async (req, res) => {
  const ai = createAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'La búsqueda de noticias verificables en vivo requiere conexión de internet y clave de modelo con búsqueda web.',
      configRequired: 'Configura GEMINI_API_KEY en Settings > Secrets. Sin conexión o sin clave, puedes revisar los casos históricos de ejemplo claramente identificados.',
      requiresApiConfig: true,
    });
    return;
  }

  const { topic } = req.body as { topic?: string };
  const cleanTopic = (topic ?? 'tendencias recientes en investigación de mercados, comportamiento del consumidor y tecnología en retail').trim().slice(0, 200);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Busca noticias y reportes recientes y verificables en fuentes confiables sobre: "${cleanTopic}".
Resume de 3 a 4 acontecimientos o hallazgos reales recientes relevantes para mercadeo, ciencia de datos o comportamiento del consumidor.
Para cada punto indica:
- Qué ocurrió o qué dato publicó el reporte.
- Por qué importa para la toma de decisiones comerciales.
No inventes fechas ni enlaces; cíñete estrictamente a los resultados encontrados en la búsqueda web. Responde en español claro.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: Array<{ title: string; uri: string }> = [];
    const seen = new Set<string>();

    for (const chunk of chunks) {
      const web = chunk.web;
      if (web?.uri && !seen.has(web.uri)) {
        seen.add(web.uri);
        sources.push({
          title: web.title || web.uri,
          uri: web.uri,
        });
      }
    }

    res.json({
      verified: sources.length > 0,
      summary: response.text ?? '',
      sources,
      retrievedAt: new Date().toISOString(),
    });
  } catch (err) {
    const info = classifyGeminiError(err);
    res.status(info.status).json({
      error: info.message,
      configRequired: info.configNote,
      requiresApiConfig: true,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MARKETLAB AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
