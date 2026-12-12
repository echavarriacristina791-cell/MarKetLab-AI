import type { ChallengeItem, Survey } from '../types/marketlab';

export interface ResearchTypeDetail {
  id: 'exploratoria' | 'descriptiva' | 'causal';
  title: string;
  subtitle: string;
  goal: string;
  whenToUse: string;
  methods: string[];
  example: string;
  caution: string;
}

export const RESEARCH_TYPES: ResearchTypeDetail[] = [
  {
    id: 'exploratoria',
    title: 'Investigación Exploratoria',
    subtitle: 'Descubrir por qué ocurre un fenómeno antes de cuantificarlo',
    goal: 'Generar hipótesis, comprender motivaciones ocultas, identificar problemas emergentes y definir variables clave cuando el panorama aún es incierto.',
    whenToUse: 'Al lanzar una categoría nueva, investigar una caída inesperada de ventas o explorar nuevos hábitos culturales.',
    methods: [
      'Entrevistas en profundidad semiestructuradas',
      'Grupos focales (Focus Groups) moderados',
      'Análisis documental y revisión de literatura',
      'Observación etnográfica en punto de venta o entorno digital',
    ],
    example:
      'Ejemplo educativo: Una marca de café de especialidad entrevista a 18 trabajadores remotos para entender qué valoran al elegir bebidas energéticas naturales antes de diseñar un producto.',
    caution: 'Sus hallazgos no son estadísticamente generalizables a toda la población; sirven como base para estudios descriptivos o causales.',
  },
  {
    id: 'descriptiva',
    title: 'Investigación Descriptiva',
    subtitle: 'Medir características, frecuencias y perfiles del mercado',
    goal: 'Cuantificar con precisión quién compra, cuánto gasta, qué canales prefiere, cuál es su nivel de satisfacción y cómo se distribuyen los segmentos.',
    whenToUse: 'Cuando ya conoces las variables relevantes y necesitas dimensionar demanda, participación de mercado o actitudes en una muestra representativa.',
    methods: [
      'Encuestas estructuradas con escalas Likert y opción múltiple',
      'Paneles longitudinales de consumo',
      'Análisis estadístico de datos transaccionales y CRM',
      'Estudios de segmentación demográfica y conductual',
    ],
    example:
      'Ejemplo educativo: Encuestar a 400 compradores urbanos para medir qué porcentaje compra bebidas funcionales al menos dos veces por semana y cuánto estaría dispuesto a pagar.',
    caution: 'Describe correlaciones y proporciones, pero por sí sola no demuestra que una variable cause directamente un cambio en otra.',
  },
  {
    id: 'causal',
    title: 'Investigación Causal',
    subtitle: 'Comprobar relaciones de causa y efecto mediante experimentos',
    goal: 'Validar si modificar una variable independiente (precio, diseño, mensaje, empaque) produce un cambio medible en una variable dependiente (conversión, recompra).',
    whenToUse: 'Antes de escalar un cambio de precio, rediseñar una página de pago o invertir un presupuesto alto en una campaña.',
    methods: [
      'Pruebas A/B y experimentos multivariables controlados',
      'Mercados de prueba en ciudades o tiendas piloto',
      'Diseños experimentales con grupo de control y grupo tratamiento',
      'Modelos econométricos de elasticidad e incrementalidad',
    ],
    example:
      'Ejemplo educativo: Dividir aleatoriamente a 10.000 visitantes de una tienda en línea en dos grupos: Grupo A ve envío gratis desde $40 USD y Grupo B ve 10% de descuento directo para medir cuál genera mayor margen neto.',
    caution: 'Requiere aislar variables externas (estacionalidad, campañas paralelas) para evitar conclusiones falsas.',
  },
];

export const TECHNIQUE_COMPARISON = [
  {
    dimension: 'Propósito central',
    cualitativa: 'Comprender significados, emociones, lenguaje del cliente y motivaciones profundas.',
    cuantitativa: 'Medir magnitudes, proporciones, promedios, correlaciones y significancia estadística.',
  },
  {
    dimension: 'Tamaño típico de muestra',
    cualitativa: 'Pequeño e intencional (8 a 30 participantes hasta alcanzar saturación temática).',
    cuantitativa: 'Grande y probabilístico o por cuotas (150 a 2.000+ casos según margen de error).',
  },
  {
    dimension: 'Instrumentos habituales',
    cualitativa: 'Guía de entrevista abierta, moderación de grupos focales, diarios de uso, etnografía.',
    cuantitativa: 'Cuestionarios cerrados, escalas Likert (1–5), telemetría digital, experimentos A/B.',
  },
  {
    dimension: 'Análisis de datos',
    cualitativa: 'Codificación temática, mapas de empatía, patrones discursivos y hallazgos textuales.',
    cuantitativa: 'Estadística descriptiva, pruebas de hipótesis, regresión, segmentación por clústeres.',
  },
];

export const SOURCE_TYPES = {
  primarias: {
    title: 'Fuentes Primarias',
    summary: 'Datos recolectados de primera mano específicamente para resolver el problema actual de investigación.',
    examples: [
      'Encuestas propias aplicadas a clientes actuales o potenciales',
      'Entrevistas en profundidad con compradores y no compradores',
      'Registros propios de ventas, soporte y analítica web de primera parte',
      'Pruebas de usabilidad y experimentos de precio en tienda piloto',
    ],
    strengths: 'Alta pertinencia, control metodológico y exclusividad competitiva.',
    limits: 'Mayor inversión de tiempo, costo de campo y necesidad de diseño muestral riguroso.',
  },
  secundarias: {
    title: 'Fuentes Secundarias',
    summary: 'Información ya recopilada y publicada previamente por instituciones, gremios o investigaciones anteriores.',
    examples: [
      'Censos nacionales, institutos de estadística y bancos centrales',
      'Reportes sectoriales públicos, cámaras de comercio y estudios académicos arbitrados',
      'Informes financieros públicos de empresas cotizadas y memorias anuales',
      'Datos históricos internos archivados de campañas o investigaciones previas',
    ],
    strengths: 'Acceso rápido, bajo costo y excelente contexto macroeconómico o histórico.',
    limits: 'Pueden estar desactualizadas, usar definiciones distintas o carecer del detalle específico de tu nicho.',
  },
};

export const SEGMENTATION_PILLARS = [
  {
    name: 'Demográfica',
    variables: 'Edad, rango de ingresos, ocupación, nivel educativo, tamaño del hogar.',
    application: 'Permite dimensionar el tamaño accesible del mercado usando datos censales.',
  },
  {
    name: 'Geográfica',
    variables: 'País, ciudad, densidad urbana/rural, clima, zona comercial o cobertura logística.',
    application: 'Define surtido regional, costos de distribución y mensajes locales.',
  },
  {
    name: 'Psicográfica',
    variables: 'Valores personales, estilo de vida, sensibilidad ecológica, aversión al riesgo, aspiraciones.',
    application: 'Orienta el posicionamiento de marca, tono creativo y propuesta emocional.',
  },
  {
    name: 'Conductual',
    variables: 'Frecuencia de uso, ocasión de compra, sensibilidad al precio, lealtad y beneficio buscado.',
    application: 'Es la base más accionable para diseñar promociones, suscripciones y retención.',
  },
];

export const CONSUMER_JOURNEY_STAGES = [
  {
    stage: '01. Reconocimiento',
    trigger: 'El consumidor detecta una necesidad o fricción cotidiana.',
    researchQuestion: '¿Qué detonantes reales activan la búsqueda de solución?',
    metric: 'Recordación de categoría y búsquedas informativas',
  },
  {
    stage: '02. Consideración',
    trigger: 'Compara atributos, reseñas, precio y alternativas disponibles.',
    researchQuestion: '¿Qué criterios pesan más al descartar marcas competidoras?',
    metric: 'Tasa de consideración y percepción de valor',
  },
  {
    stage: '03. Decisión y Compra',
    trigger: 'Evalúa disponibilidad, medio de pago, entrega y confianza final.',
    researchQuestion: '¿Dónde abandona el proceso de compra y por qué?',
    metric: 'Tasa de conversión y ticket promedio',
  },
  {
    stage: '04. Uso y Lealtad',
    trigger: 'Contrasta la experiencia real frente a la promesa comercial.',
    researchQuestion: '¿Qué genera recompra orgánica o recomendación?',
    metric: 'Retención a 90 días y Net Promoter Score (NPS)',
  },
];

export const EXAMPLE_SURVEYS: Survey[] = [
  {
    id: 'ejemplo-bebida-funcional',
    title: 'Adopción de bebidas funcionales sin azúcar (Datos de ejemplo)',
    description:
      'Conjunto de ejemplo educativo (n = 12 respuestas simuladas de práctica) para analizar disposición a pagar, atributos valorados y frecuencia de consumo.',
    objective: 'Descriptiva',
    isExampleData: true,
    createdAt: '2026-11-15',
    questions: [
      {
        id: 'q1',
        prompt: '¿Qué atributo priorizas al elegir una bebida funcional diaria?',
        type: 'multiple',
        options: ['Cero azúcar añadida', 'Ingredientes naturales', 'Precio accesible', 'Aporte de energía sostenida'],
      },
      {
        id: 'q2',
        prompt: '¿Qué tan dispuesto estás a pagar un 15% adicional por envase 100% reciclable? (1 = Nada, 5 = Totalmente)',
        type: 'likert',
      },
      {
        id: 'q3',
        prompt: '¿En qué canal sueles comprar este tipo de bebidas?',
        type: 'multiple',
        options: ['Supermercado tradicional', 'Tienda de conveniencia', 'Comercio electrónico', 'Gimnasio o club'],
      },
      {
        id: 'q4',
        prompt: '¿Qué mejora esperarías encontrar en las marcas actuales?',
        type: 'text',
      },
    ],
    responses: [
      { id: 'r1', submittedAt: '2026-11-16', segment: 'Profesional Joven', answers: { q1: 'Cero azúcar añadida', q2: 4, q3: 'Supermercado tradicional', q4: 'Sabores menos artificiales y etiquetas más claras.' } },
      { id: 'r2', submittedAt: '2026-11-16', segment: 'Deportista Urbano', answers: { q1: 'Aporte de energía sostenida', q2: 5, q3: 'Gimnasio o club', q4: 'Formato multipack para toda la semana.' } },
      { id: 'r3', submittedAt: '2026-11-17', segment: 'Estudiante Universitario', answers: { q1: 'Precio accesible', q2: 2, q3: 'Tienda de conveniencia', q4: 'Promociones por volumen o combos.' } },
      { id: 'r4', submittedAt: '2026-11-17', segment: 'Profesional Joven', answers: { q1: 'Ingredientes naturales', q2: 4, q3: 'Comercio electrónico', q4: 'Suscripción mensual con envío gratuito.' } },
      { id: 'r5', submittedAt: '2026-11-18', segment: 'Deportista Urbano', answers: { q1: 'Cero azúcar añadida', q2: 5, q3: 'Supermercado tradicional', q4: 'Mayor disponibilidad en tiendas pequeñas.' } },
      { id: 'r6', submittedAt: '2026-11-18', segment: 'Profesional Joven', answers: { q1: 'Ingredientes naturales', q2: 4, q3: 'Comercio electrónico', q4: 'Certificación verificable de origen botánico.' } },
      { id: 'r7', submittedAt: '2026-11-19', segment: 'Estudiante Universitario', answers: { q1: 'Precio accesible', q2: 3, q3: 'Tienda de conveniencia', q4: 'Envase más práctico para llevar en mochila.' } },
      { id: 'r8', submittedAt: '2026-11-19', segment: 'Deportista Urbano', answers: { q1: 'Aporte de energía sostenida', q2: 4, q3: 'Gimnasio o club', q4: 'Menos cafeína y más electrolitos.' } },
      { id: 'r9', submittedAt: '2026-11-20', segment: 'Profesional Joven', answers: { q1: 'Cero azúcar añadida', q2: 5, q3: 'Supermercado tradicional', q4: 'Información nutricional frontal más legible.' } },
      { id: 'r10', submittedAt: '2026-11-20', segment: 'Hogar Familiar', answers: { q1: 'Precio accesible', q2: 3, q3: 'Supermercado tradicional', q4: 'Presentación de 1 litro para compartir.' } },
      { id: 'r11', submittedAt: '2026-11-21', segment: 'Profesional Joven', answers: { q1: 'Ingredientes naturales', q2: 4, q3: 'Comercio electrónico', q4: 'Empaque retornable o reciclable.' } },
      { id: 'r12', submittedAt: '2026-11-21', segment: 'Deportista Urbano', answers: { q1: 'Cero azúcar añadida', q2: 4, q3: 'Supermercado tradicional', q4: 'Mejor sabor cítrico natural.' } },
    ],
  },
  {
    id: 'ejemplo-comercio-omnicanal',
    title: 'Experiencia de compra omnicanal en tecnología (Datos de ejemplo)',
    description:
      'Muestra ilustrativa educativa (n = 8 respuestas de práctica) sobre fricciones entre tienda física, sitio web y servicio postventa.',
    objective: 'Exploratoria',
    isExampleData: true,
    createdAt: '2026-11-10',
    questions: [
      {
        id: 'o1',
        prompt: '¿Qué modalidad prefieres al adquirir equipos electrónicos?',
        type: 'multiple',
        options: ['Investigar en línea y comprar en tienda', 'Compra 100% digital con envío', 'Compra en línea y retiro en tienda', 'Asesoría presencial completa'],
      },
      {
        id: 'o2',
        prompt: '¿Qué tan clara consideras la política de garantía y cambios? (1 = Confusa, 5 = Muy clara)',
        type: 'likert',
      },
      {
        id: 'o3',
        prompt: 'Principal motivo que te haría desistir de la compra',
        type: 'text',
      },
    ],
    responses: [
      { id: 'or1', submittedAt: '2026-11-11', segment: 'Comprador Técnico', answers: { o1: 'Compra 100% digital con envío', o2: 4, o3: 'Costos ocultos de envío al final del carrito.' } },
      { id: 'or2', submittedAt: '2026-11-11', segment: 'Empresa PyME', answers: { o1: 'Investigar en línea y comprar en tienda', o2: 3, o3: 'Falta de inventario visible en sucursal.' } },
      { id: 'or3', submittedAt: '2026-11-12', segment: 'Comprador Ocasional', answers: { o1: 'Asesoría presencial completa', o2: 2, o3: 'Términos de garantía difíciles de entender.' } },
      { id: 'or4', submittedAt: '2026-11-12', segment: 'Comprador Técnico', answers: { o1: 'Compra en línea y retiro en tienda', o2: 5, o3: 'Filas largas para recoger un pedido ya pagado.' } },
      { id: 'or5', submittedAt: '2026-11-13', segment: 'Empresa PyME', answers: { o1: 'Compra en línea y retiro en tienda', o2: 4, o3: 'Demora en emisión de factura electrónica.' } },
      { id: 'or6', submittedAt: '2026-11-13', segment: 'Comprador Ocasional', answers: { o1: 'Investigar en línea y comprar en tienda', o2: 3, o3: 'Diferencia de precios entre la web y el local.' } },
      { id: 'or7', submittedAt: '2026-11-14', segment: 'Comprador Técnico', answers: { o1: 'Compra 100% digital con envío', o2: 4, o3: 'Plazos de entrega poco precisos.' } },
      { id: 'or8', submittedAt: '2026-11-14', segment: 'Empresa PyME', answers: { o1: 'Compra 100% digital con envío', o2: 3, o3: 'Ausencia de soporte técnico rápido postcompra.' } },
    ],
  },
];

export const INTERACTIVE_CHALLENGES: ChallengeItem[] = [
  {
    id: 'ch-1',
    category: 'Diseño Metodológico',
    difficulty: 'Fundamental',
    title: 'Caída inesperada de recompra en aplicación móvil',
    scenario:
      'Una plataforma de entrega de alimentos saludables notó que el 62% de los nuevos usuarios realiza su primera compra, pero no vuelve en los siguientes 45 días. El equipo aún no sabe si el problema radica en el tiempo de entrega, el precio o la calidad percibida del empaque.',
    question: '¿Qué secuencia de investigación científica es la más adecuada para iniciar?',
    options: [
      {
        id: 'a',
        label: 'Lanzar de inmediato una encuesta cuantitativa de 40 preguntas a 2.000 usuarios.',
        isCorrect: false,
        explanation: 'Sin explorar primero los motivos reales, una encuesta extensa podría omitir la causa verdadera y generar alta deserción al responder.',
      },
      {
        id: 'b',
        label: 'Realizar investigación exploratoria (entrevistas a usuarios que abandonaron) y luego validar la magnitud con una encuesta descriptiva breve.',
        isCorrect: true,
        explanation: 'Correcto. La fase exploratoria identifica hipótesis reales desde la voz del cliente; la descriptiva mide qué proporción del segmento comparte cada fricción.',
      },
      {
        id: 'c',
        label: 'Bajar todos los precios un 25% durante un mes sin grupo de control.',
        isCorrect: false,
        explanation: 'Reducir precios sin grupo de control ni diagnóstico destruye margen y no demuestra si el precio era la causa del abandono.',
      },
    ],
  },
  {
    id: 'ch-2',
    category: 'Sesgo Muestral',
    difficulty: 'Intermedio',
    title: 'Encuesta de satisfacción con resultado engañoso',
    scenario:
      'Un comercio minorista envió una encuesta únicamente a clientes que calificaron con 5 estrellas su última entrega en la app y concluyó que el 96% de todo su mercado está altamente satisfecho.',
    question: '¿Qué error metodológico invalida la conclusión del equipo?',
    options: [
      {
        id: 'a',
        label: 'Sesgo de selección muestral: la muestra no representa a quienes tuvieron experiencias medias o negativas.',
        isCorrect: true,
        explanation: 'Exacto. Excluir a los compradores insatisfechos o neutrales produce una sobrestimación grave de la satisfacción real del mercado.',
      },
      {
        id: 'b',
        label: 'Uso de fuente secundaria en lugar de primaria.',
        isCorrect: false,
        explanation: 'Una encuesta propia es una fuente primaria; el fallo está en cómo se seleccionó la muestra.',
      },
      {
        id: 'c',
        label: 'Falta de investigación causal mediante grupos focales.',
        isCorrect: false,
        explanation: 'Los grupos focales son cualitativos (exploratorios), no causales, y no corrigen un sesgo de muestreo cuantitativo.',
      },
    ],
  },
  {
    id: 'ch-3',
    category: 'Estrategia de Precios',
    difficulty: 'Intermedio',
    title: 'Elasticidad y guerra de descuentos',
    scenario:
      'Tu producto tiene un costo variable unitario de $18 USD y se vende a $30 USD (margen unitario de $12 USD). El área comercial propone aplicar un descuento permanente del 20% ($24 USD) esperando vender más.',
    question: '¿Qué ocurre con el margen unitario y cuánto debería crecer el volumen solo para mantener la misma utilidad bruta?',
    options: [
      {
        id: 'a',
        label: 'El margen baja a $6 USD; el volumen debe crecer un 20% para compensar.',
        isCorrect: false,
        explanation: 'Si el margen pasa de $12 USD a $6 USD, se reduce a la mitad; un aumento del 20% en unidades no alcanza a cubrir esa caída.',
      },
      {
        id: 'b',
        label: 'El margen cae a la mitad ($6 USD por unidad), por lo que el volumen de ventas tendría que duplicarse (+100%) solo para igualar la utilidad anterior.',
        isCorrect: true,
        explanation: 'Correcto. $24 - $18 = $6 USD de margen unitario. Para ganar los mismos $12 USD que generaba cada unidad antes, necesitas vender exactamente el doble de unidades.',
      },
      {
        id: 'c',
        label: 'El margen sube porque aumenta la rotación de inventario.',
        isCorrect: false,
        explanation: 'La rotación no aumenta el margen unitario cuando el costo variable por unidad se mantiene en $18 USD.',
      },
    ],
  },
  {
    id: 'ch-4',
    category: 'Investigación Causal',
    difficulty: 'Avanzado',
    title: 'Validar un nuevo empaque antes de producir 100.000 unidades',
    scenario:
      'Un equipo de diseño propone un empaque sostenible que cuesta $0.45 USD más por unidad. Afirman que aumentará las ventas en supermercados en al menos un 18%.',
    question: '¿Cómo comprobar causalidad con menor riesgo financiero antes del lanzamiento nacional?',
    options: [
      {
        id: 'a',
        label: 'Preguntar en redes sociales cuál empaque se ve más bonito.',
        isCorrect: false,
        explanation: 'La preferencia declarada en redes sociales no mide comportamiento real de compra frente a precios reales en góndola.',
      },
      {
        id: 'b',
        label: 'Ejecutar un experimento de campo controlado en dos grupos equivalentes de tiendas (tratamiento con nuevo empaque vs. control con empaque actual) durante 4 semanas.',
        isCorrect: true,
        explanation: 'Correcto. Un diseño experimental con grupo de control en condiciones reales de compra permite aislar el efecto causal del empaque sobre rotación y rentabilidad.',
      },
      {
        id: 'c',
        label: 'Cambiar el empaque en todas las tiendas del país y comparar contra las ventas del año pasado.',
        isCorrect: false,
        explanation: 'Comparar contra el año pasado mezcla inflación, estacionalidad y acciones de competidores; además asume el costo total sin validar primero.',
      },
    ],
  },
  {
    id: 'ch-5',
    category: 'Segmentación y Canales',
    difficulty: 'Fundamental',
    title: 'Conflicto entre canal directo y distribuidores',
    scenario:
      'Una marca industrial vende el 75% de su volumen mediante distribuidores regionales, pero abre una tienda en línea directa ofreciendo el mismo catálogo un 15% más barato.',
    question: '¿Qué consecuencia estratégica es más probable si no se diferencia la propuesta por canal?',
    options: [
      {
        id: 'a',
        label: 'Conflicto de canal: los distribuidores dejan de impulsar el producto al perder competitividad en precio.',
        isCorrect: true,
        explanation: 'Exacto. Competir directamente por precio contra tus propios socios comerciales erosiona la cobertura física. Lo sano es diferenciar surtido, paquetes o servicios por canal.',
      },
      {
        id: 'b',
        label: 'El mercado total se duplica automáticamente sin afectar a los distribuidores.',
        isCorrect: false,
        explanation: 'Bajar el precio en un canal propio suele canibalizar ventas existentes y deteriorar la relación con intermediarios.',
      },
      {
        id: 'c',
        label: 'Desaparece la necesidad de servicio postventa.',
        isCorrect: false,
        explanation: 'El canal directo de hecho incrementa la responsabilidad directa sobre logística, devoluciones y soporte.',
      },
    ],
  },
];

export interface OfflineCaseExample {
  id: string;
  sector: string;
  title: string;
  summary: string;
  lesson: string;
  methodTag: string;
}

export const OFFLINE_NEWS_EXAMPLES: OfflineCaseExample[] = [
  {
    id: 'ex-1',
    sector: 'Comportamiento del Consumidor',
    title: 'Transición hacia compras guiadas por relación calidad-durabilidad',
    summary:
      'Caso de estudio ilustrativo: En ciclos de sensibilidad al gasto, múltiples mercados han mostrado desplazamiento desde compras impulsivas hacia evaluación comparativa de costo por uso y garantías extendidas.',
    lesson: 'Mide el valor percibido por ciclo de vida del producto, no únicamente el precio inicial de etiqueta.',
    methodTag: 'Ejemplo educativo · Investigación Descriptiva',
  },
  {
    id: 'ex-2',
    sector: 'Tecnología en Retail',
    title: 'Uso de datos propios (First-Party Data) frente a restricciones de rastreo',
    summary:
      'Caso de estudio ilustrativo: Las empresas comerciales fortalecen programas de membresía y encuestas breves postcompra para construir segmentación consentida sin depender de cookies de terceros.',
    lesson: 'Combina fuentes primarias consentidas con análisis de cohortes de retención.',
    methodTag: 'Ejemplo educativo · Fuentes Primarias',
  },
  {
    id: 'ex-3',
    sector: 'Inteligencia Artificial Aplicada',
    title: 'Síntesis cualitativa asistida por modelos de lenguaje sobre entrevistas abiertas',
    summary:
      'Caso de estudio ilustrativo: Equipos de investigación utilizan modelos analíticos para agrupar cientos de comentarios abiertos por tema y sentimiento, manteniendo revisión humana para evitar sesgos de interpretación.',
    lesson: 'La IA acelera la codificación exploratoria, pero la validez muestral sigue dependiendo del diseño humano.',
    methodTag: 'Ejemplo educativo · Técnica Mixta',
  },
];

export const KNOWLEDGE_BENCHMARKS = [
  { segmento: 'Digital Nativo', adopcionPct: 78, retencionPct: 64, ticketPromedio: 48, sensibilidadPrecio: 62 },
  { segmento: 'Omnicanal Urbano', adopcionPct: 69, retencionPct: 72, ticketPromedio: 66, sensibilidadPrecio: 48 },
  { segmento: 'Corporativo PyME', adopcionPct: 54, retencionPct: 83, ticketPromedio: 145, sensibilidadPrecio: 35 },
  { segmento: 'Tradicional Regional', adopcionPct: 41, retencionPct: 68, ticketPromedio: 52, sensibilidadPrecio: 74 },
];

export const CHANNEL_MIX_BENCHMARK = [
  { mes: 'Ene', directo: 28, marketplace: 34, retail: 38 },
  { mes: 'Feb', directo: 31, marketplace: 35, retail: 34 },
  { mes: 'Mar', directo: 34, marketplace: 36, retail: 30 },
  { mes: 'Abr', directo: 38, marketplace: 35, retail: 27 },
  { mes: 'May', directo: 41, marketplace: 34, retail: 25 },
  { mes: 'Jun', directo: 45, marketplace: 33, retail: 22 },
];
