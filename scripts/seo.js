// Per-page SEO metadata, injected into the prerendered HTML by scripts/prerender.js
// Each page has a `key` (see src/i18n/routes.js) so prerender.js can link it to its other-language version (hreflang).
import * as faqsEs from '../src/content/faqs.js'
import * as faqsEn from '../src/content/faqs.en.js'
import { founders, FOUNDING_YEAR } from '../src/content/team.js'
import { routes } from '../src/i18n/routes.js'

export const SITE_URL = 'https://www.suri.lat'

// html lang and og:locale per language
export const LOCALES = {
  es: { html: 'es-AR', og: 'es_AR', hreflang: 'es' },
  en: { html: 'en', og: 'en_US', hreflang: 'en' },
}

const { plainAnswer } = faqsEs
const url = (key, lang) => `${SITE_URL}${routes[key][lang] === '/' ? '/' : routes[key][lang]}`

const people = lang => founders.map(f => ({
  '@type': 'Person',
  name: f.name,
  jobTitle: lang === 'en' && f.en ? f.en.role : f.role,
  worksFor: { '@id': `${SITE_URL}/#organization` },
  ...(f.linkedin && { sameAs: [f.linkedin] }),
  ...(f.org && { affiliation: { '@type': 'Organization', name: f.org.name, url: f.org.url } }),
}))

const orgText = {
  es: {
    description: 'SURI es una consultora de inteligencia artificial y automatización de procesos con base en Buenos Aires, Argentina. Ayuda a pymes y empresas de todo el país y Latinoamérica a automatizar tareas repetitivas, capacitar a sus equipos en IA y medir su madurez digital.',
    knowsAbout: ['Inteligencia artificial', 'Automatización de procesos', 'IA generativa', 'Capacitación en inteligencia artificial', 'Madurez digital', 'Transformación digital'],
    latam: 'Latinoamérica',
  },
  en: {
    description: 'SURI is an artificial intelligence and process automation consultancy based in Buenos Aires, Argentina. It helps small and mid-sized companies across Latin America and beyond automate repetitive tasks, train their teams in AI and measure their digital maturity.',
    knowsAbout: ['Artificial intelligence', 'Process automation', 'Generative AI', 'Artificial intelligence training', 'Digital maturity', 'Digital transformation'],
    latam: 'Latin America',
  },
}

const organization = lang => ({
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'SURI',
  alternateName: 'SURI IA',
  description: orgText[lang].description,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  email: 'info@suri.lat',
  foundingDate: FOUNDING_YEAR,
  foundingLocation: { '@type': 'Place', name: 'Buenos Aires, Argentina' },
  founder: people(lang),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'info@suri.lat',
    availableLanguage: ['es', 'en'],
    areaServed: 'AR',
  },
  knowsAbout: [
    ...orgText[lang].knowsAbout,
    'n8n',
    'Make',
    'Zapier',
    'ChatGPT',
    'Claude',
    'Gemini',
    'Grok',
    'Google Workspace',
  ],
  sameAs: ['https://www.linkedin.com/company/suri-ia/', 'https://diagnostico.suri.lat'],
  address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
  areaServed: [
    { '@type': 'Country', name: 'Argentina' },
    { '@type': 'Place', name: orgText[lang].latam },
  ],
})

const provider = { '@id': `${SITE_URL}/#organization` }

const faqPage = faqs => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: plainAnswer(f.a) },
  })),
})

const breadcrumb = (lang, name, key) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Inicio', item: url('home', lang) },
    { '@type': 'ListItem', position: 2, name, item: url(key, lang) },
  ],
})

const serviceText = {
  es: {
    automatizacion: {
      name: 'Automatización de procesos con IA',
      serviceType: 'Automatización de procesos',
      description: 'Diseñamos, construimos e implementamos flujos automáticos con IA, o acompañamos a tu equipo para que los desarrolle. Incluye mantenimiento continuo.',
    },
    capacitacion: {
      name: 'Capacitación en inteligencia artificial para empresas',
      serviceType: 'Capacitación en inteligencia artificial',
      description: 'Capacitación en IA para equipos no técnicos, 80% práctica y con ejemplos del propio trabajo. Curso general y cursos a medida por área.',
    },
    diagnostico: {
      name: 'Diagnóstico de madurez digital',
      serviceType: 'Consultoría de transformación digital',
      description: 'Cuestionario por rol y entrevistas en profundidad que evalúan 6 dimensiones de tu organización, con informe ejecutivo y roadmap en 3 horizontes.',
    },
  },
  en: {
    automatizacion: {
      name: 'AI-powered process automation',
      serviceType: 'Process automation',
      description: 'We design, build and deploy automated workflows with AI, or coach your team to build them. Includes ongoing maintenance.',
    },
    capacitacion: {
      name: 'Artificial intelligence training for companies',
      serviceType: 'Artificial intelligence training',
      description: 'AI training for non-technical teams, 80% hands-on and built on examples from their own work. General course and custom courses by area.',
    },
    diagnostico: {
      name: 'Digital maturity assessment',
      serviceType: 'Digital transformation consulting',
      description: 'Role-based questionnaires and in-depth interviews that evaluate 6 dimensions of your organization, with an executive report and a roadmap in 3 horizons.',
    },
  },
}

const service = (lang, key) => ({
  '@type': 'Service',
  ...serviceText[lang][key],
  url: url(key, lang),
  provider,
  ...(lang === 'en' && { availableLanguage: 'en' }),
})

const graph = items => ({ '@context': 'https://schema.org', '@graph': items })

const esPages = [
  {
    key: 'home',
    lang: 'es',
    file: 'index.html',
    updated: '2026-12-01',
    title: 'Automatización e IA para pymes | SURI',
    description: 'Consultora de IA y automatización en Buenos Aires. Automatizamos procesos, capacitamos equipos en IA y diagnosticamos la madurez digital de tu empresa.',
    jsonLd: graph([
      organization('es'),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'SURI',
        url: `${SITE_URL}/`,
        inLanguage: ['es-AR', 'en'],
        publisher: provider,
      },
      service('es', 'automatizacion'),
      service('es', 'capacitacion'),
      service('es', 'diagnostico'),
      faqPage(faqsEs.homeFaqs),
    ]),
  },
  {
    key: 'nosotros',
    lang: 'es',
    file: 'nosotros.html',
    updated: '2026-12-01',
    title: 'Quiénes somos | SURI, consultora de IA en Buenos Aires',
    description: 'Conocé quiénes empezamos SURI, la consultora de inteligencia artificial y automatización de procesos con base en Buenos Aires.',
    jsonLd: graph([
      organization('es'),
      { '@type': 'AboutPage', name: 'Quiénes somos', url: url('nosotros', 'es'), inLanguage: 'es-AR', about: provider },
      breadcrumb('es', 'Nosotros', 'nosotros'),
    ]),
  },
  {
    key: 'automatizacion',
    lang: 'es',
    file: 'automatizacion-de-procesos.html',
    updated: '2026-12-01',
    title: 'Automatización de procesos con IA para pymes | SURI Buenos Aires',
    description: 'Automatizamos tareas repetitivas de tu empresa con flujos inteligentes e IA. Diseño, implementación y mantenimiento, desde Buenos Aires para todo el país.',
    jsonLd: graph([organization('es'), service('es', 'automatizacion'), faqPage(faqsEs.automatizacionFaqs), breadcrumb('es', 'Automatización de procesos', 'automatizacion')]),
  },
  {
    key: 'capacitacion',
    lang: 'es',
    file: 'capacitacion-ia.html',
    updated: '2026-12-01',
    title: 'Capacitación en inteligencia artificial para empresas | SURI',
    description: 'Capacitación en IA para equipos, 80% práctica y con ejemplos de tu propio trabajo. Cursos generales y a medida por área, en Buenos Aires y en todo el país.',
    jsonLd: graph([organization('es'), service('es', 'capacitacion'), faqPage(faqsEs.capacitacionFaqs), breadcrumb('es', 'Capacitación en IA', 'capacitacion')]),
  },
  {
    key: 'diagnostico',
    lang: 'es',
    file: 'diagnostico.html',
    updated: '2026-12-01',
    title: 'Diagnóstico de madurez digital e IA para pymes | SURI',
    description: 'Medí la madurez digital y la adopción de IA de tu empresa. Cuestionario por rol, entrevistas y un roadmap priorizado. Más que un autodiagnóstico.',
    jsonLd: graph([organization('es'), service('es', 'diagnostico'), faqPage(faqsEs.diagnosticoFaqs), breadcrumb('es', 'Diagnóstico de madurez digital', 'diagnostico')]),
  },
]

const enPages = [
  {
    key: 'home',
    lang: 'en',
    file: 'en.html',
    updated: '2026-12-01',
    title: 'AI and process automation consultancy | SURI',
    description: 'AI and automation consultancy based in Buenos Aires. We automate processes, train teams in AI and assess your company’s digital maturity.',
    jsonLd: graph([
      organization('en'),
      service('en', 'automatizacion'),
      service('en', 'capacitacion'),
      service('en', 'diagnostico'),
      faqPage(faqsEn.homeFaqs),
    ]),
  },
  {
    key: 'nosotros',
    lang: 'en',
    file: 'en/about.html',
    updated: '2026-12-01',
    title: 'About us | SURI, AI consultancy in Buenos Aires',
    description: 'Meet the people who started SURI, the artificial intelligence and process automation consultancy based in Buenos Aires.',
    jsonLd: graph([
      organization('en'),
      { '@type': 'AboutPage', name: 'About us', url: url('nosotros', 'en'), inLanguage: 'en', about: provider },
      breadcrumb('en', 'About us', 'nosotros'),
    ]),
  },
  {
    key: 'automatizacion',
    lang: 'en',
    file: 'en/process-automation.html',
    updated: '2026-12-01',
    title: 'AI-powered process automation for businesses | SURI',
    description: 'We automate your company’s repetitive tasks with smart workflows and AI. Design, implementation and maintenance, from Buenos Aires to clients anywhere.',
    jsonLd: graph([organization('en'), service('en', 'automatizacion'), faqPage(faqsEn.automatizacionFaqs), breadcrumb('en', 'Process automation', 'automatizacion')]),
  },
  {
    key: 'capacitacion',
    lang: 'en',
    file: 'en/ai-training.html',
    updated: '2026-12-01',
    title: 'Artificial intelligence training for companies | SURI',
    description: 'AI training for teams, 80% hands-on and built on examples from your own work. General and custom courses by area, in person or online.',
    jsonLd: graph([organization('en'), service('en', 'capacitacion'), faqPage(faqsEn.capacitacionFaqs), breadcrumb('en', 'AI training', 'capacitacion')]),
  },
  {
    key: 'diagnostico',
    lang: 'en',
    file: 'en/diagnostic.html',
    updated: '2026-12-01',
    title: 'Digital maturity and AI readiness assessment | SURI',
    description: 'Measure your company’s digital maturity and AI adoption. Role-based questionnaire, interviews and a prioritized roadmap. More than a self-assessment.',
    jsonLd: graph([organization('en'), service('en', 'diagnostico'), faqPage(faqsEn.diagnosticoFaqs), breadcrumb('en', 'Digital maturity assessment', 'diagnostico')]),
  },
]

export const pages = [
  ...[...esPages, ...enPages].map(p => ({ ...p, path: routes[p.key][p.lang] })),
  {
    path: '/404',
    lang: 'es',
    file: '404.html',
    title: 'Página no encontrada | SURI',
    description: 'La página que buscás no existe o fue movida.',
    noindex: true,
  },
]
