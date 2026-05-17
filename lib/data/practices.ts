import type { Practice } from "@/lib/types";

export const practices: Practice[] = [
  {
    slug: "ia-responsable",
    title: "IA Responsable en la Práctica",
    subtitle: "Sistemas creados por humanos, sesgos y ética relacional",
    description:
      "Exploramos cómo los modelos de inteligencia artificial reflejan decisiones humanas, datos históricos y contextos culturales. Los niños y las niñas aprenden a preguntar quién diseñó un sistema, qué voces faltan y cómo cuidar la relación entre tecnología, cuerpo y comunidad.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=85&auto=format&fit=crop",
    imageAlt: "Manos interactuando con una interfaz luminosa de inteligencia artificial",
  },
  {
    slug: "aprendizaje-creativo-corporal",
    title: "Aprendizaje Creativo y Corporal",
    subtitle: "Barro, acuarelas y la continuidad entre lo analógico y lo digital",
    description:
      "El aprendizaje atraviesa las manos antes que la pantalla: modelado en barro, acuarelas y movimiento. Después, lo digital amplía lo vivido en el cuerpo, sin sustituir la materia, el tacto ni el ritmo de hacer juntos en el taller.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&q=85&auto=format&fit=crop",
    imageAlt: "Manos moldeando arcilla en un taller creativo",
  },
  {
    slug: "alfabetizacion-digital-critica",
    title: "Alfabetización Digital Crítica",
    subtitle: "Pantallas, bienestar emocional y riesgos en línea",
    description:
      "Construimos criterio para decidir cuándo, cómo y para qué usar pantallas. Hablamos de bienestar emocional, privacidad, comparación social y riesgos en línea desde la confianza del grupo, con acuerdos claros de cuidado mutuo.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=85&auto=format&fit=crop",
    imageAlt: "Niños aprendiendo juntos con dispositivos en un entorno guiado",
  },
  {
    slug: "comunidad-identidad",
    title: "Comunidad e Identidad",
    subtitle: "Saberes locales, territorio, suelo, plantas y memoria colectiva",
    description:
      "El territorio de Ajalpan es parte del currículo: suelo, plantas, historias de familia y memoria colectiva. Las infancias reconocen su lugar en el mundo y narran su identidad con orgullo, sin homogeneizar culturas ni borrar saberes locales.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c0d3?w=1600&q=85&auto=format&fit=crop",
    imageAlt: "Campo verde y comunidad en un paisaje rural",
  },
  {
    slug: "curiosidad-cientifica",
    title: "Curiosidad Científica",
    subtitle: "Microscopía, entorno, polen, plumas y preguntas guiadas",
    description:
      "La ciencia empieza con mirar de cerca: microscopios, hojas, polen, plumas y preguntas que nacen del entorno inmediato. Observamos, registramos y formulamos hipótesis sin prisa, honrando la curiosidad como motor del aprendizaje.",
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9db0281cd?w=1600&q=85&auto=format&fit=crop",
    imageAlt: "Microscopio y muestras naturales sobre una mesa de laboratorio",
  },
  {
    slug: "codigo-narrativa-sonora",
    title: "Código y Narrativa Sonora",
    subtitle: "Scratch, ritmo, voz e historias contadas en comunidad",
    description:
      "Programación visual en Scratch se entrelaza con narración oral, ritmo y voz. Los proyectos digitales llevan historias propias del barrio y del grupo, donde el código es medio para escuchar, contar y celebrar la creatividad colectiva.",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1600&q=85&auto=format&fit=crop",
    imageAlt: "Instrumentos musicales y espacio de creación sonora",
  },
];

export const heroImage = {
  src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=2400&q=90&auto=format&fit=crop",
  alt: "Grupo de personas aprendiendo y colaborando en un espacio comunitario",
};

export const siteConfig = {
  name: "Silicio & Flor",
  tagline: "Community-Led Digital Agency & Creative Literacy Lab",
  location: "Ajalpan, Puebla",
  email: "hola@silicioyflor.org",
  heroTitle:
    "Grounding AI in Local Identity, Embodied Learning, and Community Care.",
} as const;
