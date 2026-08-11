import { AITool } from '../types/tool';

export const tools: AITool[] = [
{
  id: 'chatgpt',
  name: 'ChatGPT',
  category: 'Asistentes',
  description:
  'Asistente conversacional de OpenAI para redactar, resumir, programar y analizar documentos con GPT-5.',
  pricingModel: 'freemium',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://chat.openai.com',
  rating: 4.8
},
{
  id: 'claude',
  name: 'Claude',
  category: 'Asistentes',
  description:
  'Modelo de Anthropic enfocado en textos largos, razonamiento cuidadoso y trabajo con bases de código extensas.',
  pricingModel: 'freemium',
  priceFrom: 18,
  priceLabel: 'Desde $18/mes',
  url: 'https://claude.ai',
  rating: 4.7
},
{
  id: 'midjourney',
  name: 'Midjourney',
  category: 'Imagen',
  description:
  'Generador de imágenes con una estética muy cuidada, ideal para conceptos visuales, moodboards y arte editorial.',
  pricingModel: 'pago',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://midjourney.com',
  rating: 4.6
},
{
  id: 'stable-diffusion',
  name: 'Stable Diffusion',
  category: 'Imagen',
  description:
  'Modelo de difusión de código abierto que puedes ejecutar localmente y ajustar con tus propios estilos.',
  pricingModel: 'gratis',
  priceFrom: 0,
  priceLabel: 'Gratis',
  url: 'https://stability.ai',
  rating: 4.3
},
{
  id: 'elevenlabs',
  name: 'ElevenLabs',
  category: 'Audio',
  description:
  'Voces sintéticas realistas y clonación de voz en más de 30 idiomas para doblajes, podcasts y audiolibros.',
  pricingModel: 'freemium',
  priceFrom: 5,
  priceLabel: 'Desde $5/mes',
  url: 'https://elevenlabs.io',
  rating: 4.5
},
{
  id: 'runway',
  name: 'Runway',
  category: 'Video',
  description:
  'Suite de edición y generación de video con texto a video, rotoscopia automática y efectos en tiempo real.',
  pricingModel: 'freemium',
  priceFrom: 15,
  priceLabel: 'Desde $15/mes',
  url: 'https://runwayml.com',
  rating: 4.4
},
{
  id: 'descript',
  name: 'Descript',
  category: 'Video',
  description:
  'Edita video y podcast como si fuera un documento de texto, con transcripción, subtítulos y eliminación de muletillas.',
  pricingModel: 'freemium',
  priceFrom: 24,
  priceLabel: 'Desde $24/mes',
  url: 'https://descript.com',
  rating: 4.2
},
{
  id: 'github-copilot',
  name: 'GitHub Copilot',
  category: 'Código',
  description:
  'Autocompletado y chat dentro del editor, con contexto de todo el repositorio y revisión de pull requests.',
  pricingModel: 'pago',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://github.com/features/copilot',
  rating: 4.5
},
{
  id: 'cursor',
  name: 'Cursor',
  category: 'Código',
  description:
  'Editor basado en VS Code con agentes que refactorizan varios archivos a la vez y explican tu código.',
  pricingModel: 'freemium',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://cursor.com',
  rating: 4.6
},
{
  id: 'perplexity',
  name: 'Perplexity',
  category: 'Investigación',
  description:
  'Buscador conversacional que responde con fuentes citadas y permite investigar temas paso a paso.',
  pricingModel: 'freemium',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://perplexity.ai',
  rating: 4.4
},
{
  id: 'gemini-notebook',
  name: 'Gemini Notebook',
  category: 'Investigación',
  description:
  'Sube tus documentos y obtén resúmenes, preguntas guiadas y hasta un resumen en formato pódcast, con los modelos Gemini.',
  pricingModel: 'gratis',
  priceFrom: 0,
  priceLabel: 'Gratis',
  url: 'https://notebooklm.google.com',
  rating: 4.3
},
{
  id: 'notion-ai',
  name: 'Notion AI',
  category: 'Productividad',
  description:
  'Escritura, resúmenes y búsqueda inteligente integrados en tu espacio de trabajo y bases de datos de Notion.',
  pricingModel: 'pago',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://notion.so/product/ai',
  rating: 4.1
},
{
  id: 'zapier-ai',
  name: 'Zapier AI',
  category: 'Automatización',
  description:
  'Crea automatizaciones entre más de 6.000 apps describiendo el flujo en lenguaje natural.',
  pricingModel: 'freemium',
  priceFrom: 30,
  priceLabel: 'Desde $30/mes',
  url: 'https://zapier.com/ai',
  rating: 4.2
},
{
  id: 'n8n',
  name: 'n8n',
  category: 'Automatización',
  description:
  'Plataforma de automatización con nodos de IA que puedes autoalojar sin límite de ejecuciones.',
  pricingModel: 'gratis',
  priceFrom: 0,
  priceLabel: 'Gratis (self-hosted)',
  url: 'https://n8n.io',
  rating: 4.4
},
{
  id: 'figma-make',
  name: 'Figma Make',
  category: 'Diseño',
  description:
  'Convierte prompts y archivos de Figma en prototipos funcionales sin salir del lienzo de diseño.',
  pricingModel: 'pago',
  priceFrom: 16,
  priceLabel: 'Desde $16/mes',
  url: 'https://figma.com',
  rating: 4.0
},
{
  id: 'gamma',
  name: 'Gamma',
  category: 'Diseño',
  description:
  'Genera presentaciones, documentos y sitios web con formato automático a partir de un guion breve.',
  pricingModel: 'freemium',
  priceFrom: 8,
  priceLabel: 'Desde $8/mes',
  url: 'https://gamma.app',
  rating: 4.1
},
{
  id: 'harvey',
  name: 'Harvey',
  category: 'Legal',
  description:
  'Copiloto legal para revisión de contratos, due diligence y redacción con control de trazabilidad.',
  pricingModel: 'personalizado',
  priceFrom: null,
  priceLabel: 'A consultar',
  url: 'https://harvey.ai',
  rating: 4.3
},
{
  id: 'glean',
  name: 'Glean',
  category: 'Productividad',
  description:
  'Buscador empresarial que conecta Slack, Drive y Jira para responder con el conocimiento interno de tu equipo.',
  pricingModel: 'personalizado',
  priceFrom: null,
  priceLabel: 'A consultar',
  url: 'https://glean.com',
  rating: 4.2
},
{
  id: 'suno',
  name: 'Suno',
  category: 'Audio',
  description:
  'Compone canciones completas con voz e instrumentación a partir de una descripción de estilo y letra.',
  pricingModel: 'freemium',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://suno.com',
  rating: 4.2
},
{
  id: 'hugging-face',
  name: 'Hugging Face',
  category: 'Investigación',
  description:
  'Repositorio de modelos, datasets y demos abiertos, con inferencia gestionada para pasar a producción.',
  pricingModel: 'freemium',
  priceFrom: 9,
  priceLabel: 'Desde $9/mes',
  url: 'https://huggingface.co',
  rating: 4.7
},
// Asistentes
{
  id: 'gemini',
  name: 'Gemini',
  category: 'Asistentes',
  description:
  'Asistente multimodal de Google integrado con Gmail, Docs y Drive, con ventana de contexto muy amplia.',
  pricingModel: 'freemium',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://gemini.google.com',
  rating: 4.5
},
{
  id: 'microsoft-copilot',
  name: 'Microsoft Copilot',
  category: 'Asistentes',
  description:
  'Copiloto corporativo dentro de Word, Excel, Teams y Outlook, con acceso a los datos de tu organización.',
  pricingModel: 'pago',
  priceFrom: 30,
  priceLabel: 'Desde $30/mes',
  url: 'https://copilot.microsoft.com',
  rating: 4.0
},
{
  id: 'grok',
  name: 'Grok',
  category: 'Asistentes',
  description:
  'Asistente de xAI con acceso en tiempo real a la conversación pública de X y un tono más directo.',
  pricingModel: 'freemium',
  priceFrom: 16,
  priceLabel: 'Desde $16/mes',
  url: 'https://grok.com',
  rating: 4.1
},
// Imagen
{
  id: 'ideogram',
  name: 'Ideogram',
  category: 'Imagen',
  description:
  'Generador de imágenes especialmente bueno con texto legible dentro de la escena: carteles, logos y packaging.',
  pricingModel: 'freemium',
  priceFrom: 8,
  priceLabel: 'Desde $8/mes',
  url: 'https://ideogram.ai',
  rating: 4.3
},
{
  id: 'firefly',
  name: 'Adobe Firefly',
  category: 'Imagen',
  description:
  'Generación y edición con licencia comercial segura, integrada en Photoshop e Illustrator.',
  pricingModel: 'freemium',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://firefly.adobe.com',
  rating: 4.1
},
{
  id: 'flux',
  name: 'Flux',
  category: 'Imagen',
  description:
  'Modelos de Black Forest Labs con excelente detalle y control de composición, disponibles por API o en local.',
  pricingModel: 'freemium',
  priceFrom: 6,
  priceLabel: 'Desde $6/mes',
  url: 'https://blackforestlabs.ai',
  rating: 4.4
},
// Audio
{
  id: 'assemblyai',
  name: 'AssemblyAI',
  category: 'Audio',
  description:
  'API de transcripción y comprensión de audio con diarización, resúmenes y detección de temas.',
  pricingModel: 'freemium',
  priceFrom: 12,
  priceLabel: 'Desde $12/mes',
  url: 'https://assemblyai.com',
  rating: 4.4
},
{
  id: 'udio',
  name: 'Udio',
  category: 'Audio',
  description:
  'Composición musical con control fino de estructura, estilo y voces para pistas originales sin regalías.',
  pricingModel: 'freemium',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://udio.com',
  rating: 4.1
},
{
  id: 'adobe-podcast',
  name: 'Adobe Podcast',
  category: 'Audio',
  description:
  'Limpia grabaciones de voz, elimina ruido y reverberación y deja el audio con calidad de estudio.',
  pricingModel: 'gratis',
  priceFrom: 0,
  priceLabel: 'Gratis',
  url: 'https://podcast.adobe.com',
  rating: 4.2
},
// Video
{
  id: 'sora',
  name: 'Sora',
  category: 'Video',
  description:
  'Texto a video de OpenAI con planos coherentes de larga duración y control de cámara y continuidad.',
  pricingModel: 'pago',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://openai.com/sora',
  rating: 4.4
},
{
  id: 'kling',
  name: 'Kling',
  category: 'Video',
  description:
  'Generación de video con movimiento muy realista y buen manejo de físicas, ideal para tomas cortas de producto.',
  pricingModel: 'freemium',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://klingai.com',
  rating: 4.2
},
{
  id: 'heygen',
  name: 'HeyGen',
  category: 'Video',
  description:
  'Avatares y doblaje con sincronización labial en decenas de idiomas para formación y marketing a escala.',
  pricingModel: 'freemium',
  priceFrom: 29,
  priceLabel: 'Desde $29/mes',
  url: 'https://heygen.com',
  rating: 4.1
},
// Código
{
  id: 'claude-code',
  name: 'Claude Code',
  category: 'Código',
  description:
  'Agente de terminal que lee tu repositorio, ejecuta comandos y entrega cambios revisables en varios archivos.',
  pricingModel: 'pago',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://claude.com/claude-code',
  rating: 4.7
},
{
  id: 'windsurf',
  name: 'Windsurf',
  category: 'Código',
  description:
  'Editor con agente que mantiene el contexto del proyecto y propone flujos completos de implementación.',
  pricingModel: 'freemium',
  priceFrom: 15,
  priceLabel: 'Desde $15/mes',
  url: 'https://windsurf.com',
  rating: 4.3
},
{
  id: 'v0',
  name: 'v0',
  category: 'Código',
  description:
  'Genera interfaces en React y Tailwind a partir de prompts o capturas, con despliegue inmediato en Vercel.',
  pricingModel: 'freemium',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://v0.dev',
  rating: 4.2
},
// Investigación
{
  id: 'elicit',
  name: 'Elicit',
  category: 'Investigación',
  description:
  'Revisiones de literatura automatizadas: extrae datos de cientos de papers y los organiza en tablas comparables.',
  pricingModel: 'freemium',
  priceFrom: 12,
  priceLabel: 'Desde $12/mes',
  url: 'https://elicit.com',
  rating: 4.4
},
{
  id: 'consensus',
  name: 'Consensus',
  category: 'Investigación',
  description:
  'Buscador científico que resume el grado de acuerdo entre estudios sobre una pregunta concreta.',
  pricingModel: 'freemium',
  priceFrom: 9,
  priceLabel: 'Desde $9/mes',
  url: 'https://consensus.app',
  rating: 4.2
},
{
  id: 'deep-research',
  name: 'Deep Research',
  category: 'Investigación',
  description:
  'Agente que navega la web durante minutos y devuelve informes extensos con fuentes verificables.',
  pricingModel: 'pago',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://openai.com',
  rating: 4.5
},
// Productividad
{
  id: 'granola',
  name: 'Granola',
  category: 'Productividad',
  description:
  'Toma notas de tus reuniones combinando el audio con lo que escribiste y genera actas y siguientes pasos.',
  pricingModel: 'freemium',
  priceFrom: 18,
  priceLabel: 'Desde $18/mes',
  url: 'https://granola.ai',
  rating: 4.6
},
{
  id: 'superhuman',
  name: 'Superhuman',
  category: 'Productividad',
  description:
  'Cliente de correo que prioriza la bandeja, redacta respuestas en tu tono y resume hilos largos.',
  pricingModel: 'pago',
  priceFrom: 25,
  priceLabel: 'Desde $25/mes',
  url: 'https://superhuman.com',
  rating: 4.3
},
{
  id: 'motion',
  name: 'Motion',
  category: 'Productividad',
  description:
  'Planifica tu día de forma automática encajando tareas, reuniones y plazos en el calendario.',
  pricingModel: 'pago',
  priceFrom: 19,
  priceLabel: 'Desde $19/mes',
  url: 'https://usemotion.com',
  rating: 4.0
},
// Automatización
{
  id: 'make',
  name: 'Make',
  category: 'Automatización',
  description:
  'Constructor visual de escenarios con módulos de IA para clasificar, extraer y enrutar información.',
  pricingModel: 'freemium',
  priceFrom: 9,
  priceLabel: 'Desde $9/mes',
  url: 'https://make.com',
  rating: 4.3
},
{
  id: 'lindy',
  name: 'Lindy',
  category: 'Automatización',
  description:
  'Agentes que atienden correo, agenda y CRM siguiendo instrucciones escritas en lenguaje natural.',
  pricingModel: 'freemium',
  priceFrom: 49,
  priceLabel: 'Desde $49/mes',
  url: 'https://lindy.ai',
  rating: 4.1
},
{
  id: 'gumloop',
  name: 'Gumloop',
  category: 'Automatización',
  description:
  'Flujos de trabajo con IA para equipos de operaciones: scraping, enriquecimiento de datos e informes recurrentes.',
  pricingModel: 'freemium',
  priceFrom: 97,
  priceLabel: 'Desde $97/mes',
  url: 'https://gumloop.com',
  rating: 4.0
},
// Diseño
{
  id: 'magic-patterns',
  name: 'Magic Patterns',
  category: 'Diseño',
  description:
  'Prototipa interfaces reales en React desde un prompt y itera con tu propio sistema de diseño.',
  pricingModel: 'freemium',
  priceFrom: 20,
  priceLabel: 'Desde $20/mes',
  url: 'https://magicpatterns.com',
  rating: 4.6
},
{
  id: 'canva-magic',
  name: 'Canva Magic Studio',
  category: 'Diseño',
  description:
  'Plantillas, redimensionado automático y edición de imagen con IA para equipos sin perfil de diseño.',
  pricingModel: 'freemium',
  priceFrom: 15,
  priceLabel: 'Desde $15/mes',
  url: 'https://canva.com/magic-studio',
  rating: 4.2
},
{
  id: 'framer-ai',
  name: 'Framer AI',
  category: 'Diseño',
  description:
  'Genera y publica sitios web responsive con copy, secciones y animaciones listas para producción.',
  pricingModel: 'freemium',
  priceFrom: 10,
  priceLabel: 'Desde $10/mes',
  url: 'https://framer.com',
  rating: 4.1
},
// Legal
{
  id: 'spellbook',
  name: 'Spellbook',
  category: 'Legal',
  description:
  'Redacta y revisa cláusulas dentro de Word, señalando riesgos y desviaciones de tus plantillas.',
  pricingModel: 'personalizado',
  priceFrom: null,
  priceLabel: 'A consultar',
  url: 'https://spellbook.legal',
  rating: 4.2
},
{
  id: 'luminance',
  name: 'Luminance',
  category: 'Legal',
  description:
  'Analiza carteras enteras de contratos para detectar anomalías, vencimientos y cláusulas críticas.',
  pricingModel: 'personalizado',
  priceFrom: null,
  priceLabel: 'A consultar',
  url: 'https://luminance.com',
  rating: 4.1
},
{
  id: 'robin-ai',
  name: 'Robin AI',
  category: 'Legal',
  description:
  'Negociación asistida de contratos con playbooks propios y control de versiones para equipos legales.',
  pricingModel: 'personalizado',
  priceFrom: null,
  priceLabel: 'A consultar',
  url: 'https://robinai.com',
  rating: 4.0
}];


export const categories = Array.from(new Set(tools.map((t) => t.category))).sort(
  (a, b) => a.localeCompare(b, 'es')
);