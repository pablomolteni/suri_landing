import { Fragment, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import logoHColor from './assets/logos/logo-h-color.svg'
import logoHBlanco from './assets/logos/logo-h-blanco.svg'
import { track } from './analytics.js'
import { founders } from './content/team.js'
import { LANGS, routes, langOf, routeKeyOf } from './i18n/routes.js'
import { LangProvider, useLang, useT, usePath } from './i18n/index.jsx'

// All visible copy lives in src/i18n/es.jsx and src/i18n/en.jsx (FAQs in src/content/faqs*.js).

/* ─── Scroll reveal hook ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/* ─── Scroll to top on route change ─── */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/* ─── Language toggle: links to the same page in the other language ─── */
function LangSwitch({ className = '' }) {
  const lang = useLang()
  const t = useT()
  const { pathname } = useLocation()
  const other = lang === 'es' ? 'en' : 'es'
  const href = routes[routeKeyOf(pathname) || 'home'][other]

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={t.nav.switchAria}
      className={`text-sm font-semibold text-gray-700 hover:text-[#0061FC] border border-gray-200 rounded-full px-3 py-1 transition-colors duration-200 ${className}`}
    >
      {t.nav.switchLabel}
    </a>
  )
}

/* ─── Navbar ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const t = useT()
  const path = usePath()
  const { ids } = t
  const home = path('home')
  const isHome = location.pathname === home
  const isDiag = location.pathname === path('diagnostico')
  const hasContact = ['home', 'automatizacion', 'capacitacion', 'nosotros'].map(path).includes(location.pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const homeAnchor = id => (isHome ? `#${id}` : `${home}#${id}`)

  const links = [
    { label: t.nav.services, href: homeAnchor(ids.servicios) },
    { label: t.nav.how, href: homeAnchor(ids.proceso) },
    { label: t.nav.forWhom, href: homeAnchor(ids.audiencia) },
    { label: t.nav.diag, href: path('diagnostico') },
  ]

  const ctaHref = isDiag ? `#${ids.contactoDiag}` : hasContact ? `#${ids.contacto}` : `${home}#${ids.contacto}`
  const ctaLabel = t.nav.cta

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm' : 'bg-white border-b border-gray-100'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href={home} className="flex items-center">
          <img src={logoHColor} alt="SURI" className="h-7 w-auto" />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-200 ${scrolled ? 'text-gray-600 hover:text-[#0061FC]' : 'text-gray-700 hover:text-[#0061FC]'}`}
            >
              {l.label}
            </a>
          ))}
          <LangSwitch />
          <a
            href={ctaHref}
            data-ritmo="arrow"
            className="px-5 py-2 rounded-full text-sm font-semibold gradient-bg text-white hover:opacity-90 transition-all duration-200"
          >
            {ctaLabel}
          </a>
        </div>

        {/* Mobile: language toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <LangSwitch />
          <button
            className="p-2 text-gray-800"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            <div className="w-5 h-0.5 mb-1.5 bg-gray-800" />
            <div className="w-5 h-0.5 mb-1.5 bg-gray-800" />
            <div className="w-5 h-0.5 bg-gray-800" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-gray-700 font-medium" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href={ctaHref} onClick={() => setOpen(false)} className="px-5 py-2 rounded-full text-sm font-semibold text-center gradient-bg text-white">
            {ctaLabel}
          </a>
        </div>
      )}
    </nav>
  )
}

/* ─── Footer ─── */
function Footer() {
  const t = useT()
  const path = usePath()
  const f = t.footer
  const services = ['automatizacion', 'capacitacion', 'diagnostico'].map(k => ({ label: f.services[k], href: path(k) }))

  return (
    <footer className="bg-[#0D0D14] pt-12 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          <div>
            <img src={logoHBlanco} alt="SURI" className="h-6 w-auto mb-4" />
            <p className="text-gray-400 text-sm leading-relaxed">{f.tagline}</p>
            <p className="text-gray-400 text-sm mt-1">{f.location}</p>
          </div>
          <div>
            <p className="text-white text-sm font-semibold mb-3">{f.servicesTitle}</p>
            <ul className="flex flex-col gap-2">
              {services.map(s => (
                <li key={s.href}>
                  <a href={s.href} className="text-gray-400 text-sm hover:text-white transition-colors">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white text-sm font-semibold mb-3">SURI</p>
            <ul className="flex flex-col gap-2">
              <li><a href={path('nosotros')} className="text-gray-400 text-sm hover:text-white transition-colors">{f.about}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-white text-sm font-semibold mb-3">{f.contactTitle}</p>
            <ul className="flex flex-col gap-2">
              <li><a href="mailto:info@suri.lat" className="text-gray-400 text-sm hover:text-white transition-colors">info@suri.lat</a></li>
              <li><a href="https://www.linkedin.com/company/suri-ia/" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-white transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 text-xs">© {new Date().getFullYear()} SURI. {f.rights}</p>
          <p className="text-gray-400 text-xs">{f.motto}</p>
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════
   SHARED SECTIONS
   ══════════════════════════════════════════════ */

/* ─── Page hero (service pages) ─── */
function PageHero({ tags, title, subtitle, primary, secondary }) {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden noise">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-white/10 blur-3xl" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-6xl mx-auto px-6 py-32 text-white w-full">
        <div className="max-w-3xl">
          <div className="animate-fade-up flex flex-wrap gap-3 mb-8">
            {tags.map(tag => (
              <span key={tag} className="px-4 py-1.5 rounded-full border border-white/30 text-sm font-semibold tracking-widest">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl md:text-6xl font-extrabold leading-[1.05] mb-6">
            {title}
          </h1>

          <p className="animate-fade-up-delay-2 text-lg md:text-xl font-medium text-white/80 mb-10 max-w-2xl">
            {subtitle}
          </p>

          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <a href={primary.href} className="px-8 py-4 rounded-full bg-white text-[#0061FC] font-bold text-base hover:scale-105 transition-transform duration-200 shadow-lg">
              {primary.label}
            </a>
            <a href={secondary.href} className="px-8 py-4 rounded-full border border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200">
              {secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Section header ─── */
function SectionHeader({ eyebrow, title, subtitle, dark = false, fix = false }) {
  return (
    <div className="text-center mb-16">
      <p data-ritmo-fix={fix ? 'eyebrow' : undefined} className={`reveal font-semibold tracking-widest text-sm uppercase mb-4 ${dark ? 'text-[#A37EF7]' : 'text-[#0061FC]'}`}>{eyebrow}</p>
      <h2 data-ritmo-fix={fix ? 'section-title' : undefined} className={`reveal text-4xl md:text-5xl font-extrabold leading-tight ${dark ? 'text-white' : 'text-[#0D0D0D]'}`}>{title}</h2>
      {subtitle && (
        <p className={`reveal mt-4 max-w-2xl mx-auto text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</p>
      )}
    </div>
  )
}

/* ─── Text with inline [text](/path) links ─── */
function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return m
      ? <a key={i} href={m[2]} className="text-[#0061FC] font-semibold hover:underline">{m[1]}</a>
      : part
  })
}

/* ─── Problem statement (dark band) ─── */
function ProblemSection({ eyebrow, title, paragraphs }) {
  return (
    <section className="bg-[#0D0D14] py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#A37EF7]/40 to-transparent" />
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeader eyebrow={eyebrow} title={title} dark />
        <div className="flex flex-col gap-5 -mt-8">
          {paragraphs.map(p => (
            <p key={p} className="reveal text-gray-400 text-lg leading-relaxed">{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Card grid ─── */
function CardGrid({ items, cardBg = 'bg-[#F8F9FF]', cols = 'lg:grid-cols-3' }) {
  const colors = ['#0061FC', '#A37EF7', '#F58CF5']
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols} gap-4`}>
      {items.map((item, i) => (
        <div key={item.title} className={`reveal reveal-delay-${(i % 3) + 1} ${cardBg} rounded-2xl p-6 hover:shadow-md transition-shadow duration-300`}>
          <div className="w-3 h-3 rounded-full mb-4" style={{ background: colors[i % 3] }} />
          <h3 className="font-bold text-[#0D0D0D] text-lg mb-2">{item.title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed"><RichText text={item.desc} /></p>
        </div>
      ))}
    </div>
  )
}

/* ─── Numbered steps ─── */
// ritmo: home-only Ritmo animations (steps filling in sequence, background tone, visual fixes F1)
function StepsSection({ id, eyebrow, title, subtitle, steps, footerTitle, footerText, bg = 'bg-white', ritmo = false }) {
  const gridCols = { 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' }[steps.length]
  const inset = `${50 / steps.length}%`
  const toneColor = bg === 'bg-white' ? '#FFFFFF' : '#F8F9FF'

  return (
    <section id={id} data-ritmo-tone={ritmo ? toneColor : undefined} className={`py-24 ${bg}`}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} fix={ritmo} />

        <div data-ritmo={ritmo ? 'steps stagger' : undefined} className={`relative grid ${gridCols} gap-8`}>
          <div
            data-ritmo-line={ritmo ? '' : undefined}
            className="hidden md:block absolute h-0.5 bg-gradient-to-r from-[#0061FC] via-[#A37EF7] to-[#F58CF5]"
            style={{ top: '40px', left: inset, right: inset }}
          />
          {steps.map((s, i) => (
            <div key={s.title} className={`reveal reveal-delay-${i + 1} relative text-center`}>
              <div data-ritmo-step={ritmo ? '' : undefined} className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center text-white text-2xl font-extrabold mx-auto mb-6 shadow-lg relative z-10">
                {i + 1}
              </div>
              <h3 className="font-bold text-[#0D0D0D] text-lg mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-14 text-center">
          <p data-ritmo-fix={ritmo ? 'eyebrow' : undefined} className="text-[#0061FC] font-bold tracking-widest text-sm uppercase">{footerTitle}</p>
          <p className="text-gray-500 text-sm mt-2">{footerText}</p>
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ ─── */
function FaqSection({ faqs, bg = 'bg-white', eyebrow, title, fix = false }) {
  const t = useT()
  return (
    <section id={t.ids.faq} className={`py-24 ${bg}`}>
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeader eyebrow={eyebrow ?? t.faqDefault.eyebrow} title={title ?? t.faqDefault.title} fix={fix} />
        <div className="flex flex-col gap-3">
          {faqs.map(f => (
            <details key={f.q} className="reveal group bg-[#F8F9FF] rounded-2xl px-6 py-5 open:shadow-md transition-shadow duration-300">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-[#0D0D0D]">
                <h3 className="text-base">{f.q}</h3>
                <span className="text-[#A37EF7] text-xl leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="text-gray-600 text-sm leading-relaxed mt-3"><RichText text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Contact form (shared by the general and diagnostic contact sections) ─── */
function useContactForm(source, formName) {
  const lang = useLang()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: source ? `[${source}]\n\n${form.message}` : form.message,
          lang,
        }),
      })
      if (res.ok) {
        setStatus('ok'); setForm({ name: '', email: '', message: '' })
        track('generate_lead', { form_name: formName, page_path: window.location.pathname, language: lang })
      }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  return { form, status, handleChange, handleSubmit }
}

function ContactForm({ idPrefix, messagePh, submitLabel, source, formName }) {
  const c = useT().contact
  const { form, status, handleChange, handleSubmit } = useContactForm(source, formName)
  const inputClass = 'w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A37EF7]/40 focus:border-[#A37EF7] transition-all'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor={`${idPrefix}-name`} className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">{c.name}</label>
        <input type="text" id={`${idPrefix}-name`} name="name" autoComplete="name" required value={form.name} onChange={handleChange} placeholder={c.namePh}
          className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-email`} className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">{c.email}</label>
        <input type="email" id={`${idPrefix}-email`} name="email" autoComplete="email" required value={form.email} onChange={handleChange} placeholder={c.emailPh}
          className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-message`} className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">{c.message}</label>
        <textarea id={`${idPrefix}-message`} name="message" required rows={3} value={form.message} onChange={handleChange} placeholder={messagePh}
          className={`${inputClass} resize-none`} />
      </div>

      {status === 'ok' && <p className="text-green-600 text-sm font-medium text-center py-2">{c.ok}</p>}
      {status === 'error' && <p className="text-red-500 text-sm text-center py-2">{c.error}<span className="font-semibold">info@suri.lat</span></p>}

      <button type="submit" disabled={status === 'sending'}
        className="w-full py-3.5 rounded-xl gradient-bg text-white font-bold text-sm hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed">
        {status === 'sending' ? c.sending : submitLabel}
      </button>
    </form>
  )
}

function CheckList({ items }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map(item => (
        <li key={item} className="flex items-center gap-3 text-sm text-white/80">
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          {item}
        </li>
      ))}
    </ul>
  )
}

function ContactLinks() {
  return (
    <div className="reveal mt-12 flex flex-wrap justify-center gap-8 text-white/60 text-sm">
      <a href="https://www.suri.lat" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.suri.lat</a>
      <span className="text-white/30">·</span>
      <a href="mailto:info@suri.lat" className="hover:text-white transition-colors">info@suri.lat</a>
      <span className="text-white/30">·</span>
      <a href="https://www.linkedin.com/company/suri-ia/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
    </div>
  )
}

/* ══════════════════════════════════════════════
   HOME PAGE SECTIONS
   ══════════════════════════════════════════════ */

/* ─── Hero ─── */
function Hero() {
  const t = useT()
  const h = t.home.hero
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden noise">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-white/10 blur-3xl" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-6xl mx-auto px-6 py-32 text-white">
        <div className="max-w-3xl">
          <div className="animate-fade-up flex flex-wrap gap-3 mb-8">
            {h.tags.map(tag => (
              <span key={tag} className="px-4 py-1.5 rounded-full border border-white/30 text-sm font-semibold tracking-widest">
                {tag}
              </span>
            ))}
          </div>

          <h1 data-ritmo="lines" className="animate-fade-up-delay-1 text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6">
            {h.title}
          </h1>

          <p className="animate-fade-up-delay-2 text-xl md:text-2xl font-medium text-white/80 mb-10 max-w-xl">
            {h.subtitle}
          </p>

          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <a href={`#${t.ids.contacto}`} data-ritmo="arrow" className="px-8 py-4 rounded-full bg-white text-[#0061FC] font-bold text-base hover:scale-105 transition-transform duration-200 shadow-lg">
              {h.primary}
            </a>
            <a href={`#${t.ids.servicios}`} className="px-8 py-4 rounded-full border border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200">
              {h.secondary}
            </a>
          </div>
          {/* F4 (ritmo-visual-fixes.css): online diagnostic CTA. Adds copy taken from /diagnostico,
              so it stays off until Pablo approves the text.
          <div className="ritmo-diag-hero animate-fade-up-delay-4">
            <a href="https://diagnostico.suri.lat" data-ritmo="arrow">Hacé el diagnóstico inicial →</a>
            <span>Menos de 20 minutos · Sin registrarse ni dar datos de pago</span>
          </div>
          */}
        </div>
      </div>
    </section>
  )
}

/* ─── Problem ─── */
const problemIcons = [
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#A37EF7]">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#A37EF7]">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#A37EF7]">
    <rect x="2" y="3" width="8" height="8" rx="1"/><rect x="14" y="3" width="8" height="8" rx="1"/><rect x="2" y="13" width="8" height="8" rx="1"/><rect x="14" y="13" width="8" height="8" rx="1"/>
  </svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#A37EF7]">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>,
]

function Problem() {
  const p = useT().home.problem

  return (
    <section className="bg-[#0D0D14] pt-24 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#A37EF7]/40 to-transparent" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p data-ritmo-fix="eyebrow" className="reveal text-[#A37EF7] font-semibold tracking-widest text-sm mb-4 uppercase">{p.eyebrow}</p>
          <h2 data-ritmo-fix="section-title" className="reveal text-4xl md:text-5xl font-extrabold text-white leading-tight">
            {p.title}
          </h2>
          <p className="reveal text-gray-400 mt-4 max-w-xl mx-auto text-lg">
            {p.subtitle}
          </p>
        </div>

        <div data-ritmo="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {p.items.map((item, i) => (
            <div
              key={item.title}
              className={`reveal reveal-delay-${i + 1} bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-[#A37EF7]/30 transition-all duration-300`}
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">{problemIcons[i]}</div>
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── What is SURI ─── */
function WhatIsSuri() {
  const t = useT()
  const w = t.home.what
  const colors = ['bg-[#0061FC]', 'bg-[#A37EF7]', 'bg-[#F58CF5]']

  return (
    <section id={t.ids.suri} data-ritmo-tone="#FFFFFF" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p data-ritmo-fix="eyebrow" className="reveal text-[#0061FC] font-semibold tracking-widest text-sm uppercase mb-4">{w.eyebrow}</p>
            <h2 data-ritmo-fix="section-title" className="reveal text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-[#0D0D0D]">
              {w.title}
            </h2>
            <p className="reveal text-gray-600 text-lg leading-relaxed mb-8">
              {w.text}
            </p>
            <div data-ritmo-fix="label" className="reveal inline-block px-5 py-3 rounded-xl bg-[#F8F9FF] border border-[#0061FC]/10 text-[#0061FC] font-medium text-sm">
              {w.label}
            </div>
          </div>

          <div data-ritmo="stagger" className="flex flex-col gap-4">
            {w.pillars.map((p, i) => (
              <div
                key={p.title}
                className={`reveal reveal-delay-${i + 1} flex items-start gap-4 bg-[#F8F9FF] rounded-2xl p-5 hover:shadow-md transition-shadow duration-300`}
              >
                <div className={`${colors[i]} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D0D0D] text-base">{p.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Services ─── */
// Layout per card, in the same order as the copy in home.services.items
const serviceLayout = [
  { color: '#0061FC', route: 'capacitacion', featured: false, mobileOrder: 2 },
  { color: '#A37EF7', route: 'automatizacion', featured: true, mobileOrder: 1 },
  { color: '#F58CF5', route: 'diagnostico', featured: false, mobileOrder: 3 },
]

function Services() {
  const [open, setOpen] = useState(null)
  const t = useT()
  const path = usePath()
  const copy = t.home.services
  const services = copy.items.map((item, i) => ({ ...item, ...serviceLayout[i], ctaHref: path(serviceLayout[i].route) }))

  return (
    <section id={t.ids.servicios} data-ritmo-tone="#F8F9FF" className="py-24 bg-[#F8F9FF]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p data-ritmo-fix="eyebrow" className="reveal text-[#0061FC] font-semibold tracking-widest text-sm uppercase mb-4">{copy.eyebrow}</p>
          <h2 data-ritmo-fix="section-title" className="reveal text-4xl md:text-5xl font-extrabold text-[#0D0D0D]">
            {copy.title}
          </h2>
        </div>

        <div data-ritmo="stagger" className="grid lg:grid-cols-3 gap-6 items-start">
          {services.map((s, i) => {
            const isOpen = open === i
            return (
              <div
                key={s.title}
                style={{ order: s.mobileOrder }}
                className={`reveal lg:order-none rounded-3xl p-7 flex flex-col transition-all duration-300
                  ${s.featured
                    ? 'bg-white shadow-2xl ring-2 ring-[#A37EF7]/30 lg:-mt-4 lg:mb-4'
                    : 'bg-white shadow-sm hover:shadow-lg'
                  }`}
              >
                <div className="w-3 h-3 rounded-full mb-5" style={{ background: s.color }} />
                <h3 className={`font-bold text-[#0D0D0D] mb-2 ${s.featured ? 'text-2xl' : 'text-xl'}`}>{s.title}</h3>
                <p className="text-sm font-medium mb-3" style={{ color: s.color }}>{s.tagline}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.summary}</p>

                <div
                  className="overflow-hidden transition-all duration-500 ease-in-out"
                  style={{ maxHeight: isOpen ? '600px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <div className="mb-5 flex flex-col gap-3">
                    {s.details.map(d => (
                      <div key={d.label} className="rounded-xl bg-[#F8F9FF] px-4 py-3">
                        <p className="font-semibold text-[#0D0D0D] text-sm mb-0.5">{d.label}</p>
                        <p className="text-gray-500 text-xs leading-relaxed">{d.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="text-sm font-semibold transition-colors text-left flex items-center gap-1"
                    style={{ color: isOpen ? '#9ca3af' : s.color }}
                  >
                    <span>{isOpen ? copy.less : copy.more}</span>
                  </button>
                  <a
                    href={s.ctaHref}
                    data-ritmo="arrow"
                    data-ritmo-fix={s.color === '#F58CF5' ? 'pink-cta' : undefined}
                    className="w-full text-center py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                    style={{ background: s.featured ? `linear-gradient(135deg, #0061FC, #A37EF7)` : s.color }}
                  >
                    {s.cta}
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── How we work ─── */
function HowWeWork() {
  const t = useT()
  const h = t.home.how

  return (
    <StepsSection
      id={t.ids.proceso}
      eyebrow={h.eyebrow}
      title={h.title}
      subtitle={h.subtitle}
      steps={h.steps}
      footerTitle={h.footerTitle}
      footerText={h.footerText}
      ritmo
    />
  )
}

/* ─── For whom ─── */
function ForWhom() {
  const t = useT()
  const f = t.home.forWhom

  return (
    <section id={t.ids.audiencia} className="py-24 bg-[#F8F9FF]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p data-ritmo-fix="eyebrow" className="reveal text-[#0061FC] font-semibold tracking-widest text-sm uppercase mb-4">{f.eyebrow}</p>
            <h2 data-ritmo-fix="section-title" className="reveal text-4xl md:text-5xl font-extrabold text-[#0D0D0D] leading-tight mb-6">
              {f.title}
            </h2>
            <p className="reveal text-gray-500 text-lg leading-relaxed">
              {f.text}
            </p>
          </div>

          <div data-ritmo="stagger" className="flex flex-col gap-4">
            {f.traits.map((tr, i) => (
              <div
                key={tr.title}
                className={`reveal reveal-delay-${i + 1} flex items-start gap-4 bg-white rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-shadow duration-300`}
              >
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full gradient-bg" />
                <div>
                  <p className="font-bold text-[#0D0D0D] text-sm">{tr.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{tr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA / Contact ─── */
const SCHEDULING_URL = 'https://calendar.app.google/wd3pFyhNQ5cvne6e9'

// source tags the lead email and stays in Spanish so leads read the same in the inbox and in GA
function Contact({ eyebrow, title, subtitle, source, fix = false }) {
  const t = useT()
  const c = t.contact

  return (
    <section id={t.ids.contacto} className="relative py-24 overflow-hidden noise">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-white/10 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="text-center text-white mb-14">
          <p data-ritmo-fix={fix ? 'eyebrow' : undefined} className="reveal text-white/70 font-semibold tracking-widest text-sm uppercase mb-4">{eyebrow ?? c.eyebrow}</p>
          <h2 data-ritmo-fix={fix ? 'section-title' : undefined} className="reveal text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            {title ?? c.title}
          </h2>
          <p className="reveal text-white/75 text-lg max-w-lg mx-auto">
            {subtitle ?? c.subtitle}
          </p>
        </div>

        <div data-ritmo="stagger" className="grid md:grid-cols-2 gap-6 items-start">
          <div className="reveal bg-white/15 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-white flex flex-col justify-between gap-8">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6 text-white">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">{c.scheduleTitle}</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {c.scheduleText}
              </p>
              <CheckList items={c.scheduleBullets} />
            </div>
            <a
              href={SCHEDULING_URL}
              onClick={() => track('schedule_call_click', { page_path: window.location.pathname })}
              target="_blank"
              rel="noopener noreferrer"
              data-ritmo="arrow"
              className="w-full text-center py-4 rounded-xl bg-white text-[#0061FC] font-bold text-sm hover:scale-[1.02] transition-transform duration-200 shadow-lg"
            >
              {c.scheduleCta}
            </a>
          </div>

          <div className="reveal reveal-delay-1 bg-white rounded-3xl p-8 flex flex-col">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#F8F9FF] flex items-center justify-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="#0061FC" strokeWidth="1.8" className="w-6 h-6">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0D0D0D] mb-2">{c.writeTitle}</h3>
              <p className="text-gray-500 text-sm">{c.writeText}</p>
            </div>

            <ContactForm
              idPrefix="contact"
              messagePh={c.messagePh}
              submitLabel={c.send}
              source={source}
              formName={source || 'Contacto general'}
            />
          </div>
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════
   DIAGNÓSTICO PAGE SECTIONS
   ══════════════════════════════════════════════ */

/* ─── Diag Hero ─── */
function DiagHero() {
  const t = useT()
  const h = t.diag.hero
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden noise">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-white/10 blur-3xl" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div className="text-white">
            <div className="animate-fade-up flex flex-wrap gap-3 mb-8">
              {h.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 rounded-full border border-white/30 text-sm font-semibold tracking-widest">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="animate-fade-up-delay-1 text-4xl md:text-5xl font-extrabold leading-[1.05] mb-6">
              {h.title}
            </h1>

            <p className="animate-fade-up-delay-2 text-lg md:text-xl font-medium text-white/80 mb-10">
              {h.subtitle}
            </p>

            <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
              <a
                href={`#${t.ids.contactoDiag}`}
                className="px-8 py-4 rounded-full bg-white text-[#0061FC] font-bold text-base hover:scale-105 transition-transform duration-200 shadow-lg"
              >
                {h.primary}
              </a>
              <a
                href={`#${t.ids.comoFunciona}`}
                className="px-8 py-4 rounded-full border border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200"
              >
                {h.secondary}
              </a>
            </div>
          </div>

          {/* Right — product screenshot */}
          <div className="animate-fade-up-delay-2 hidden lg:flex justify-end items-center">
            <div className="relative w-full max-w-lg">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-white/10 blur-2xl rounded-3xl scale-95" />
              <img
                src="/scoring_1.webp"
                width="1212"
                height="810"
                alt={h.imgAlt}
                className="relative rounded-2xl shadow-2xl w-full h-auto border border-white/20"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─── Diag Qué es ─── */
function DiagQueEs() {
  const t = useT()
  const q = t.diag.queEs
  const colors = ['#0061FC', '#0061FC', '#A37EF7', '#A37EF7', '#F58CF5', '#F58CF5']

  return (
    <section id={t.ids.queEs} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="reveal text-[#0061FC] font-semibold tracking-widest text-sm uppercase mb-4">{q.eyebrow}</p>
          <h2 className="reveal text-4xl md:text-5xl font-extrabold text-[#0D0D0D]">
            {q.title}
          </h2>
          <p className="reveal text-gray-500 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            {q.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {q.dimensions.map((d, i) => (
            <div key={d} className={`reveal reveal-delay-${(i % 4) + 1} bg-[#F8F9FF] rounded-2xl p-5 hover:shadow-md transition-shadow duration-300`}>
              <div className="w-3 h-3 rounded-full mb-3" style={{ background: colors[i] }} />
              <p className="text-[#0D0D0D] font-semibold text-sm leading-tight">{d}</p>
            </div>
          ))}
        </div>

        <p className="reveal text-center text-gray-400 text-sm max-w-lg mx-auto">
          {q.note}
        </p>
      </div>
    </section>
  )
}

/* ─── Diag Cómo funciona ─── */
function DiagComoFunciona() {
  const t = useT()
  const c = t.diag.como

  return (
    <StepsSection
      id={t.ids.comoFunciona}
      bg="bg-[#F8F9FF]"
      eyebrow={c.eyebrow}
      title={c.title}
      subtitle={c.subtitle}
      steps={c.steps}
      footerTitle={c.footerTitle}
      footerText={c.footerText}
    />
  )
}

/* ─── Diag Entregables ─── */
function DiagEntregables() {
  const t = useT()
  const e = t.diag.entregables

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="reveal text-[#0061FC] font-semibold tracking-widest text-sm uppercase mb-4">{e.eyebrow}</p>
          <h2 className="reveal text-4xl md:text-5xl font-extrabold text-[#0D0D0D] leading-tight">
            {e.title}
          </h2>
          <p className="reveal text-gray-500 mt-4 max-w-xl mx-auto text-lg">
            {e.subtitle}
          </p>
        </div>

        {/* Two columns: bullets + screenshots */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — deliverable list */}
          <div className="flex flex-col gap-3">
            {e.items.map((item, i) => (
              <div key={item.title} className={`reveal reveal-delay-${Math.min(i + 1, 6)} flex items-start gap-4 bg-[#F8F9FF] rounded-2xl px-5 py-4 hover:shadow-md transition-shadow duration-300`}>
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full gradient-bg" />
                <div>
                  <p className="font-bold text-[#0D0D0D] text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
            <a
              href={`#${t.ids.contactoDiag}`}
              className="reveal mt-2 inline-block px-8 py-4 rounded-full gradient-bg text-white font-bold text-base hover:opacity-90 transition-all duration-200 text-center"
            >
              {e.cta}
            </a>
          </div>

          {/* Right — screenshot */}
          <div className="reveal">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <img src="/scoring_5.webp" width="983" height="889" loading="lazy" decoding="async" alt={e.imgAlt} className="w-full h-auto" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─── Diag Más que un autodiagnóstico ─── */
function DiagAutodiagnostico() {
  const a = useT().diag.auto

  return (
    <section className="py-24 bg-[#F8F9FF]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow={a.eyebrow}
          title={a.title}
          subtitle={a.subtitle}
        />
        <CardGrid items={a.views} cardBg="bg-white" />
        <p className="reveal text-center text-gray-600 text-lg font-medium mt-10 max-w-2xl mx-auto">
          {a.closing}
        </p>
      </div>
    </section>
  )
}

/* ─── Diag Contact ─── */
function DiagContact() {
  const t = useT()
  const c = t.contact
  const d = t.diag.contact

  return (
    <section id={t.ids.contactoDiag} className="relative py-24 overflow-hidden noise">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-white/10 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="text-center text-white mb-14">
          <p className="reveal text-white/70 font-semibold tracking-widest text-sm uppercase mb-4">{d.eyebrow}</p>
          <h2 className="reveal text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            {d.title}
          </h2>
          <p className="reveal text-white/75 text-lg max-w-xl mx-auto">
            {d.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="reveal bg-white/15 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-white flex flex-col justify-between gap-8">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6 text-white">
                  <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">{d.startTitle}</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {d.startText}
              </p>
              <CheckList items={d.startBullets} />
            </div>
            <a
              href="https://diagnostico.suri.lat"
              onClick={() => track('start_diagnostic_click', { page_path: window.location.pathname })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-4 rounded-xl bg-white text-[#0061FC] font-bold text-sm hover:scale-[1.02] transition-transform duration-200 shadow-lg"
            >
              {d.startCta}
            </a>
          </div>

          <div id={t.ids.escribinos} className="reveal reveal-delay-1 bg-white rounded-3xl p-8 flex flex-col scroll-mt-24">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#F8F9FF] flex items-center justify-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="#0061FC" strokeWidth="1.8" className="w-6 h-6">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0D0D0D] mb-2">{c.writeTitle}</h3>
              <p className="text-gray-500 text-sm">{c.writeText}</p>
            </div>

            <ContactForm
              idPrefix="diag"
              messagePh={d.messagePh}
              submitLabel={d.send}
              source="Diagnóstico de Adopción Tecnológica"
              formName="Diagnóstico"
            />
          </div>
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════
   PAGES
   ══════════════════════════════════════════════ */

function HomePage() {
  useReveal()
  const t = useT()
  return (
    <>
      <Hero />
      <Problem />
      <WhatIsSuri />
      <Services />
      <HowWeWork />
      <ForWhom />
      <FaqSection
        faqs={t.faqs.homeFaqs}
        bg="bg-white"
        eyebrow={t.home.faq.eyebrow}
        title={t.home.faq.title}
        fix
      />
      <Contact fix />
    </>
  )
}

function DiagnosticoPage() {
  useReveal()
  const t = useT()
  return (
    <>
      <DiagHero />
      <DiagEntregables />
      <DiagAutodiagnostico />
      <DiagComoFunciona />
      <DiagQueEs />
      <FaqSection faqs={t.faqs.diagnosticoFaqs} bg="bg-white" />
      <DiagContact />
    </>
  )
}

/* ══════════════════════════════════════════════
   SERVICE PAGES
   ══════════════════════════════════════════════ */

/* ─── Callout with inline links ─── */
function Callout({ title, text, bg = 'bg-white' }) {
  return (
    <section className={`py-16 ${bg}`}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="reveal rounded-3xl p-8 md:p-10 bg-gradient-suri-soft border border-[#A37EF7]/20 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0D0D0D] mb-4">{title}</h2>
          <p className="text-gray-600 text-lg leading-relaxed"><RichText text={text} /></p>
        </div>
      </div>
    </section>
  )
}

const TOOLS = ['n8n', 'Make', 'Zapier', 'OpenAI', 'ChatGPT', 'Claude', 'Gemini', 'Grok', 'Google Workspace']

function AutomatizacionPage() {
  useReveal()
  const t = useT()
  const p = t.automatizacion

  return (
    <>
      <PageHero
        tags={p.hero.tags}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ label: p.hero.primary, href: `#${t.ids.contacto}` }}
        secondary={{ label: p.hero.secondary, href: `#${t.ids.proceso}` }}
      />
      <ProblemSection
        eyebrow={p.problem.eyebrow}
        title={p.problem.title}
        paragraphs={p.problem.paragraphs}
      />
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow={p.areas.eyebrow}
            title={p.areas.title}
          />
          <CardGrid items={p.areas.items} />
          <div className="reveal mt-12 text-center">
            <p className="text-gray-500 text-sm mb-4">{p.areas.toolsLabel}</p>
            <ul className="flex flex-wrap justify-center gap-3">
              {TOOLS.map(tool => (
                <li key={tool} className="px-4 py-2 rounded-full bg-[#F8F9FF] border border-[#0061FC]/10 text-[#0D0D0D] text-sm font-semibold">{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-24 bg-[#F8F9FF]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow={p.modes.eyebrow}
            title={p.modes.title}
          />
          <CardGrid items={p.modes.items} cardBg="bg-white" />
        </div>
      </section>
      <StepsSection
        id={t.ids.proceso}
        eyebrow={p.steps.eyebrow}
        title={p.steps.title}
        steps={p.steps.items}
        footerTitle={p.steps.footerTitle}
        footerText={p.steps.footerText}
      />
      <Callout
        bg="bg-white"
        title={p.callout.title}
        text={p.callout.text}
      />
      <FaqSection faqs={t.faqs.automatizacionFaqs} bg="bg-white" />
      <Contact
        eyebrow={p.contact.eyebrow}
        title={p.contact.title}
        subtitle={p.contact.subtitle}
        source="Automatización de procesos"
      />
    </>
  )
}

function CapacitacionPage() {
  useReveal()
  const t = useT()
  const p = t.capacitacion

  return (
    <>
      <PageHero
        tags={p.hero.tags}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ label: p.hero.primary, href: `#${t.ids.contacto}` }}
        secondary={{ label: p.hero.secondary, href: `#${t.ids.modalidades}` }}
      />
      <ProblemSection
        eyebrow={p.problem.eyebrow}
        title={p.problem.title}
        paragraphs={p.problem.paragraphs}
      />
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow={p.approach.eyebrow}
            title={p.approach.title}
          />
          <CardGrid items={p.approach.items} cols="lg:grid-cols-4" />
        </div>
      </section>
      <section id={t.ids.modalidades} className="py-24 bg-[#F8F9FF]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow={p.formats.eyebrow}
            title={p.formats.title}
            subtitle={p.formats.subtitle}
          />
          <CardGrid items={p.formats.items} cardBg="bg-white" />
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="reveal text-[#0061FC] font-semibold tracking-widest text-sm uppercase mb-4">{p.forWhom.eyebrow}</p>
          <h2 className="reveal text-4xl md:text-5xl font-extrabold text-[#0D0D0D] leading-tight mb-6">
            {p.forWhom.title}
          </h2>
          <p className="reveal text-gray-500 text-lg leading-relaxed">
            {p.forWhom.text}
          </p>
        </div>
      </section>
      <Callout
        bg="bg-white"
        title={p.callout.title}
        text={p.callout.text}
      />
      <FaqSection faqs={t.faqs.capacitacionFaqs} bg="bg-white" />
      <Contact
        eyebrow={p.contact.eyebrow}
        title={p.contact.title}
        subtitle={p.contact.subtitle}
        source="Capacitación IA"
      />
    </>
  )
}

function NosotrosPage() {
  useReveal()
  const t = useT()
  const lang = useLang()
  const p = t.nosotros

  const initials = name => name.split(' ').map(w => w[0]).join('')
  const team = founders.map(f => (lang !== 'es' && f[lang] ? { ...f, ...f[lang] } : f))

  return (
    <>
      <PageHero
        tags={p.hero.tags}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ label: p.hero.primary, href: `#${t.ids.contacto}` }}
        secondary={{ label: p.hero.secondary, href: `#${t.ids.equipo}` }}
      />
      <ProblemSection
        eyebrow={p.problem.eyebrow}
        title={p.problem.title}
        paragraphs={p.problem.paragraphs}
      />
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow={p.principles.eyebrow}
            title={p.principles.title}
          />
          <CardGrid items={p.principles.items} />
        </div>
      </section>
      <section id={t.ids.equipo} className="py-24 bg-[#F8F9FF]">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader
            eyebrow={p.team.eyebrow}
            title={p.team.title}
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {team.map((f, i) => (
              <div key={f.name} className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl p-8 shadow-sm`}>
                <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-white text-xl font-extrabold mb-5" aria-hidden="true">
                  {initials(f.name)}
                </div>
                <h3 className="font-bold text-[#0D0D0D] text-xl">{f.name}</h3>
                <p className="text-[#0061FC] font-semibold text-sm mt-1">{f.role}</p>
                {f.bio.map(para => (
                  <p key={para} className="text-gray-500 text-sm leading-relaxed mt-4">
                    {f.org
                      ? para.split(f.org.name).map((part, j) => (
                          <Fragment key={j}>
                            {j > 0 && (
                              <a href={f.org.url} target="_blank" rel="noopener noreferrer" className="text-[#0061FC] font-semibold hover:underline">
                                {f.org.name}
                              </a>
                            )}
                            {part}
                          </Fragment>
                        ))
                      : para}
                  </p>
                ))}
                {f.linkedin && (
                  <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-[#0061FC] text-sm font-semibold hover:underline">
                    LinkedIn
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Contact
        eyebrow={p.contact.eyebrow}
        title={p.contact.title}
        subtitle={p.contact.subtitle}
        source="Nosotros"
      />
    </>
  )
}

// One prerendered 404 serves every missing URL, so it speaks both languages
function NotFoundPage() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden noise">
      <div className="absolute inset-0 gradient-bg" />
      <div className="relative max-w-6xl mx-auto px-6 py-32 text-white text-center">
        <p className="font-semibold tracking-widest text-sm uppercase mb-4 text-white/70">Error 404</p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">Página no encontrada</h1>
        <p className="text-lg text-white/80 mb-10 max-w-lg mx-auto">
          La página que buscás no existe o fue movida.
        </p>
        <a href="/" className="px-8 py-4 rounded-full bg-white text-[#0061FC] font-bold text-base hover:scale-105 transition-transform duration-200 shadow-lg">
          Volver al inicio
        </a>
        <p lang="en" className="mt-12 text-sm text-white/70">
          Page not found. <a href="/en" hrefLang="en" className="font-semibold text-white underline">Go to the English homepage</a>
        </p>
      </div>
    </section>
  )
}

/* ─── App shell ─── */
const pageComponents = {
  home: HomePage,
  diagnostico: DiagnosticoPage,
  automatizacion: AutomatizacionPage,
  capacitacion: CapacitacionPage,
  nosotros: NosotrosPage,
}

export function AppShell() {
  const { pathname } = useLocation()
  const lang = langOf(pathname)

  // Ritmo animations: browser only, loaded after hydration so it never touches the prerendered markup
  // before React does. The script starts itself on load (window.Ritmo.init) and is idempotent.
  useEffect(() => {
    import('./ritmo/ritmo-animations.js')
  }, [])

  return (
    <LangProvider value={lang}>
      <div className="font-sans">
        <ScrollToTop />
        <Navbar />
        <Routes>
          {Object.entries(pageComponents).flatMap(([key, Page]) =>
            LANGS.map(l => <Route key={`${key}-${l}`} path={routes[key][l]} element={<Page />} />)
          )}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </LangProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
