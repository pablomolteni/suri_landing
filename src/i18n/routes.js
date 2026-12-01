// Every page in both languages. Shared by the app (links, language toggle) and scripts/seo.js (hreflang, sitemap).
// Spanish stays at the root; English lives under /en with translated slugs.

export const LANGS = ['es', 'en']

export const routes = {
  home: { es: '/', en: '/en' },
  diagnostico: { es: '/diagnostico', en: '/en/diagnostic' },
  automatizacion: { es: '/automatizacion-de-procesos', en: '/en/process-automation' },
  capacitacion: { es: '/capacitacion-ia', en: '/en/ai-training' },
  nosotros: { es: '/nosotros', en: '/en/about' },
}

// Language of a known page; unknown paths (404) are Spanish
export function langOf(pathname) {
  return Object.values(routes).some(r => r.en === pathname) ? 'en' : 'es'
}

// Key in `routes` for a pathname, or null
export function routeKeyOf(pathname) {
  return Object.keys(routes).find(k => routes[k].es === pathname || routes[k].en === pathname) || null
}
