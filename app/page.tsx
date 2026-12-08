import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, BookOpen, CheckCircle2, Compass, Layers, Plus } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

const GUMROAD_URL = "https://jonxfernadez.gumroad.com/l/neural-system-board"

export const metadata: Metadata = {
  title: "Guía gratis para diseñar tus hábitos | Ciclo de Hábitos",
  description:
    "Descargá gratis la guía «El arte de diseñar hábitos» y empezá a construir rutinas que encajen con tu vida. Después, ordená tu día con NEURAL System en Notion.",
  alternates: {
    canonical: "https://ciclodehabitos.com/",
    languages: {
      "es-AR": "https://ciclodehabitos.com/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Ciclo de Hábitos",
    title: "Guía gratis para diseñar tus hábitos | Ciclo de Hábitos",
    description:
      "Una guía práctica para diseñar un hábito que puedas sostener, y un sistema simple en Notion para ordenar tu día.",
    url: "https://ciclodehabitos.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guía gratis para diseñar tus hábitos | Ciclo de Hábitos",
    description:
      "Una guía práctica para diseñar un hábito que puedas sostener, y un sistema simple en Notion para ordenar tu día.",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ciclodehabitos.com/#site",
      url: "https://ciclodehabitos.com/",
      name: "Ciclo de Hábitos",
      inLanguage: "es-AR",
      publisher: { "@id": "https://ciclodehabitos.com/#joni" },
    },
    {
      "@type": "Person",
      "@id": "https://ciclodehabitos.com/#joni",
      name: "Joni",
      url: "https://ciclodehabitos.com/",
      jobTitle: "Creador de Ciclo de Hábitos",
    },
    {
      "@type": "DigitalDocument",
      name: "El arte de diseñar hábitos",
      description: "Guía gratuita para diseñar un hábito que puedas sostener.",
      url: "https://ciclodehabitos.com/guia",
      isAccessibleForFree: true,
      inLanguage: "es-AR",
      author: { "@id": "https://ciclodehabitos.com/#joni" },
    },
    {
      "@type": "Product",
      name: "NEURAL System",
      description:
        "Plantilla de Notion para organizar pendientes, proyectos, áreas de vida y un hábito en 30 días.",
      brand: { "@type": "Brand", name: "Ciclo de Hábitos" },
      offers: {
        "@type": "Offer",
        price: "19",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: GUMROAD_URL,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿La guía es gratis?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí. Podés descargar «El arte de diseñar hábitos» gratis desde la página de la guía.",
          },
        },
        {
          "@type": "Question",
          name: "¿Necesito saber mucho de productividad o usar Notion hace tiempo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. La guía y NEURAL System te acompañan paso a paso desde el principio.",
          },
        },
        {
          "@type": "Question",
          name: "¿Por dónde conviene empezar si recién llego?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Empezá por la guía gratuita para diseñar un hábito. Cuando quieras ordenar tu organización diaria, sumá NEURAL System.",
          },
        },
        {
          "@type": "Question",
          name: "¿Sirve tanto para temas personales como laborales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí. Te ayuda a ordenar pendientes cotidianos, proyectos y áreas de vida en un mismo lugar.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué pasa si un día no cumplo con todo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nada se arruina. La idea es tener un sistema flexible y una versión mínima para retomar sin culpa.",
          },
        },
      ],
    },
  ],
}

const EMPATHY_POINTS = [
  {
    icon: "🧠",
    title: "Demasiadas cosas en la cabeza",
    description:
      "Pendientes, ideas y responsabilidades sueltas que te hacen sentir atrasado incluso antes de empezar.",
  },
  {
    icon: "🏔️",
    title: "Empezar demasiado grande",
    description:
      "Querer cambiar cinco cosas a la vez o apuntar a una rutina perfecta que dura solo unos días.",
  },
  {
    icon: "⚙️",
    title: "Sistemas que dan más trabajo que ayuda",
    description:
      "Apps o listas complicadas que terminás abandonando porque no se adaptan a tu ritmo.",
  },
]

const GUIDE_PILLARS = [
  {
    step: "01",
    title: "Un hábito, no cinco",
    description: "Elegís qué construir primero y por qué.",
  },
  {
    step: "02",
    title: "Una versión mínima",
    description: "Lo suficientemente simple como para cumplirlo un mal día.",
  },
  {
    step: "03",
    title: "Tu vida real primero",
    description: "Un diseño que se acomoda a tu tiempo y energía actuales.",
  },
]

const PRINCIPLES = [
  {
    title: "Paso a paso, sin culpa",
    description:
      "Avanzar poco a poco vale mucho más que frenar por querer hacerlo perfecto.",
  },
  {
    title: "Simplicidad antes que complejidad",
    description: "Un sistema útil es aquel que entendés y usás sin fricción.",
  },
  {
    title: "Tu vida real primero",
    description:
      "Las rutinas tienen que acomodarse a tu tiempo y energía actuales, no al revés.",
  },
]

const SYSTEM_MODULES = [
  {
    tag: "Captura",
    title: "Bandeja de Entrada y flujo simple",
    description:
      "Anotás lo que aparece en tu día y decidís con claridad qué hacer, qué va a un proyecto o qué podés dejar ir.",
  },
  {
    tag: "Ejecución",
    title: "Acciones y Proyectos",
    description:
      "Organizás tus pendientes y metas en marcha para saber cuál es el próximo paso concreto.",
  },
  {
    tag: "Visión",
    title: "Áreas de vida (Life Vision Board)",
    description:
      "Mirás en conjunto cómo estás llevando tus distintos frentes (trabajo, salud, finanzas, vínculos, crecimiento personal, hogar y aporte) para no descuidar lo importante.",
  },
  {
    tag: "Constancia",
    title: "Hábitos en 30 días",
    description:
      "Un espacio para elegir un hábito, definir una versión mínima fácil de cumplir, llevar un registro rápido y revisar cómo venís cada semana. Incluye guía, ejemplos y ajustes prácticos.",
  },
]

const HOW_IT_WORKS = [
  {
    number: "01",
    title: "Anotás",
    description: "Bajás a tierra lo que tenés en mente para liberar espacio mental.",
  },
  {
    number: "02",
    title: "Ordenás",
    description: "Separás lo urgente o pendiente de lo que puede esperar o no suma.",
  },
  {
    number: "03",
    title: "Avanzás",
    description: "Hacés lo que toca hoy, con foco y sin exigirte perfección.",
  },
  {
    number: "04",
    title: "Revisás",
    description: "Ajustás con calma lo que necesite un cambio en la semana.",
  },
]

const AUDIENCE_ITEMS = [
  "Personas que se están iniciando en el desarrollo personal y buscan un enfoque humano y claro.",
  "Quienes quieren ordenar su rutina sin llenarse de reglas imposibles.",
  "Quienes valoran leer con calma y contar con una guía y una plantilla práctica para organizarse.",
]

const FAQS = [
  {
    question: "¿La guía es gratis?",
    answer: (
      <>
        Sí. Podés descargar «El arte de diseñar hábitos» gratis desde la{" "}
        <Link
          href="/guia"
          className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-4 hover:text-blue-700"
        >
          página de la guía
        </Link>
        .
      </>
    ),
  },
  {
    question: "¿Necesito saber mucho de productividad o usar Notion hace tiempo?",
    answer:
      "No. La guía y NEURAL System te acompañan paso a paso desde el principio para que puedas usarlos sin complicarte.",
  },
  {
    question: "¿Por dónde conviene empezar si recién llego?",
    answer:
      "Empezá por la guía gratuita para diseñar un hábito. Cuando quieras ordenar tu organización diaria, sumá NEURAL System. Y el blog está siempre para leer con calma.",
  },
  {
    question: "¿Sirve tanto para temas personales como laborales?",
    answer:
      "Sí. Te ayuda a ordenar pendientes cotidianos, proyectos y áreas de vida en un mismo lugar.",
  },
  {
    question: "¿Qué pasa si un día no cumplo con todo?",
    answer:
      "Nada se arruina. La idea es tener un sistema flexible y una versión mínima para retomar sin culpa.",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main id="contenido">
        {/* 1. Hero Section */}
        <section className="relative py-16 md:py-28 overflow-hidden bg-background border-b border-border">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/50 via-slate-50 to-white dark:from-blue-900/20 dark:via-background dark:to-background -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-8">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                Hábitos reales • Orden personal • Paso a paso
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white tracking-tight mb-6 leading-[1.08]">
                Empezá a ordenar tu día y tus hábitos,{" "}
                <span className="text-blue-600 dark:text-blue-500">
                  sin complicarte ni exigirte de más.
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-9 leading-relaxed font-light max-w-2xl">
                Soy Joni, creador de Ciclo de Hábitos. Acompaño a personas que están dando sus
                primeros pasos en el desarrollo personal a bajar el ruido mental, organizar sus
                pendientes y construir rutinas que encajen con su vida real.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <Link
                  href="/guia"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700 hover:scale-105 shadow-lg shadow-blue-600/20"
                >
                  Descargar la guía gratis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a
                  href={GUMROAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-700 dark:text-slate-200 transition-all bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Conocer NEURAL System — USD 19
                </a>
              </div>

              <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
                Guía gratuita para empezar • Sin fórmulas mágicas ni presión • Plantilla lista en Notion
              </p>
            </div>

            {/* Portada de la guía */}
            <div className="md:col-span-5 flex justify-center">
              <Link
                href="/guia"
                aria-label="Descargar la guía El arte de diseñar hábitos"
                className="group relative w-full max-w-[320px] aspect-[3/4] bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/60"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 w-44 h-44 bg-blue-600/10 rounded-full blur-2xl -ml-14 -mb-14" />

                <div className="relative z-10 flex items-center justify-end">
                  <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-blue-300 border border-white/10">
                    PDF Gratis
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-xs font-bold tracking-widest uppercase text-slate-400">
                    Guía práctica
                  </p>
                  <p className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white group-hover:text-blue-300 transition-colors">
                    El arte de diseñar hábitos
                  </p>
                  <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between text-sm">
                    <span className="text-blue-400 font-medium">Ciclo de Hábitos • Joni</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Empatía */}
        <section className="py-20 md:py-28 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <div className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-500 uppercase mb-4">
                Por qué cuesta sostenerlo
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-5">
                Si sentís que empezás con ganas y a las semanas te dispersás,{" "}
                <span className="text-blue-600 dark:text-blue-500">no sos el único.</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                Cuando querés ordenar tu vida o sumar un buen hábito, es fácil chocar contra los
                mismos tropiezos de siempre.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {EMPATHY_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center text-2xl mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Lead Magnet (#guia) */}
        <section id="guia" className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900 -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-12 items-center relative z-10">
            <div className="md:col-span-7">
              <div className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-4">
                Guía gratuita
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
                Empezá por diseñar <span className="text-blue-400">un solo hábito</span>
              </h2>
              <p className="text-lg text-slate-300 font-light leading-relaxed max-w-xl mb-4">
                «El arte de diseñar hábitos» es el primer paso: una guía práctica para elegir un
                hábito, hacerlo lo bastante chico como para sostenerlo y acomodarlo a tu día real,
                sin depender de la motivación.
              </p>
              <p className="text-slate-400 font-light leading-relaxed max-w-xl mb-9">
                Es la puerta de entrada a Ciclo de Hábitos. Si después querés un lugar donde
                organizarlo todo, ahí está NEURAL System.
              </p>

              <Link
                href="/guia"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-500 hover:scale-105 shadow-lg shadow-blue-600/25"
              >
                Descargar la guía gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>

            <ul className="md:col-span-5 space-y-4">
              {GUIDE_PILLARS.map((pillar) => (
                <li
                  key={pillar.title}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur flex gap-4 items-start"
                >
                  <span className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 font-black text-sm flex items-center justify-center shrink-0">
                    {pillar.step}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg text-white">{pillar.title}</h3>
                    <p className="mt-1 text-slate-300 text-sm font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Quién es Joni (#joni) */}
        <section id="joni" className="py-20 md:py-28 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
              <div className="md:sticky md:top-24">
                <div className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-500 uppercase mb-4">
                  Sobre mí
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                  Un espacio cercano para construir orden{" "}
                  <span className="text-blue-600 dark:text-blue-500">a tu ritmo</span>
                </h2>
                <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                  <Image
                    src="/images/jonatan-fernandez.png"
                    alt="Joni, creador de Ciclo de Hábitos"
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Joni</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Creador de Ciclo de Hábitos
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="space-y-5 text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed max-w-2xl">
                  <p>
                    Creo en el desarrollo personal sin la exigencia de ser otra
                    persona de la noche a la mañana. Con el tiempo fui probando métodos, notas y
                    formas de organizarme hasta encontrar lo que realmente me ayudó a tener más
                    calma y claridad: un lugar simple para ordenar lo que importa y dar pasos
                    pequeños que se puedan sostener.
                  </p>
                  <p>
                    En Ciclo de Hábitos comparto reflexiones, aprendizajes y herramientas pensadas
                    para quienes buscan orden, constancia y un punto de partida claro, sin
                    tecnicismos innecesarios ni promesas vacías.
                  </p>
                </div>

                <h3 className="mt-12 font-bold text-xl text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="w-8 h-1 bg-blue-600 dark:bg-blue-500 rounded-full" />
                  Tres ideas que guían este espacio
                </h3>

                <div className="mt-6 grid sm:grid-cols-3 gap-6">
                  {PRINCIPLES.map((principle) => (
                    <div
                      key={principle.title}
                      className="p-6 bg-slate-50 dark:bg-slate-900 border-l-4 border-blue-500 rounded-r-2xl"
                    >
                      <h4 className="font-bold text-slate-900 dark:text-white">
                        {principle.title}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {principle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Sistema (#sistema) */}
        <section
          id="sistema"
          className="py-20 md:py-28 bg-slate-50/70 dark:bg-slate-950/60 border-b border-border"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 dark:text-blue-500 uppercase mb-4">
                  <Layers className="w-4 h-4" />
                  El siguiente paso • Template en Notion
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                  NEURAL System: un lugar claro para tus{" "}
                  <span className="text-blue-600 dark:text-blue-500">
                    tareas, proyectos y hábitos
                  </span>
                </h2>
                <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                  Cuando ya sepas qué hábito querés construir, necesitás un lugar donde sostenerlo.
                  Pensado para que dejes de depender de la memoria.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-7 py-5 shadow-sm shrink-0">
                <p className="text-xs font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-1">
                  Pago único
                </p>
                <p className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                  USD 19
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Acceso completo en Notion + guía paso a paso
                </p>
              </div>
            </div>

            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-6">
              Qué vas a encontrar adentro
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {SYSTEM_MODULES.map((module) => (
                <div
                  key={module.title}
                  className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <span className="inline-block text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full mb-4">
                    {module.tag}
                  </span>
                  <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-3">
                    {module.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                    {module.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
              <p className="text-lg text-slate-700 dark:text-slate-300 font-light max-w-2xl">
                Lo duplicás en tu cuenta de Notion, seguís la guía paso a paso y en pocos minutos
                tenés tu espacio listo para usar.
              </p>
              <a
                href={GUMROAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700 hover:scale-105 shadow-lg shadow-blue-600/20 shrink-0"
              >
                Conseguir NEURAL System — USD 19
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Cómo funciona */}
        <section className="py-20 md:py-28 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-500 uppercase mb-4">
                El método diario
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                Simple de entender,{" "}
                <span className="text-blue-600 dark:text-blue-500">fácil de sostener</span>
              </h2>
            </div>

            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS.map((step) => (
                <li
                  key={step.number}
                  className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center font-black text-xl mb-5">
                    {step.number}
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. Para quién es + Blog */}
        <section className="py-20 md:py-28 bg-slate-50/70 dark:bg-slate-950/60 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 dark:text-blue-500 uppercase mb-4">
                <Compass className="w-4 h-4" />
                Comunidad y enfoque
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-8">
                Para quién es este espacio
              </h2>
              <ul className="space-y-4">
                {AUDIENCE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800"
                  >
                    <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl -mr-16 -mt-16" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-500/15 border border-blue-500/30 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Seguí leyendo en el blog
                </h2>
                <p className="text-slate-300 font-light leading-relaxed mb-8">
                  Artículos claros y cercanos sobre hábitos, organización personal y cómo avanzar sin
                  quemarte en el intento. Ideal para leer con calma y llevarte una idea aplicable
                  hoy.
                </p>
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold transition-all backdrop-blur"
                >
                  Ir al blog
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="py-20 md:py-28 bg-background border-b border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-500 uppercase mb-4">
                Dudas comunes
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                Preguntas frecuentes
              </h2>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group py-6">
                  <summary className="flex justify-between items-center gap-4 font-bold text-lg text-slate-900 dark:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <Plus
                      className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Cierre */}
        <section className="py-24 md:py-28 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-blue-900/35 via-slate-900 to-slate-900 -z-10" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Empezá hoy con un <span className="text-blue-400">paso simple.</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-300 font-light max-w-xl mx-auto mb-10 leading-relaxed">
              No hace falta cambiar toda tu vida esta semana. Un poco más de orden y un hábito
              posible ya marcan diferencia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/guia"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-500 hover:scale-105 shadow-lg shadow-blue-600/25"
              >
                Descargar la guía gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a
                href={GUMROAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all bg-white/10 border border-white/20 rounded-full hover:bg-white hover:text-slate-900"
              >
                Conseguir NEURAL System — USD 19
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
