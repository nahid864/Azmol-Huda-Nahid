import { useEffect, useRef, useState } from 'react'
import { X, ExternalLink, Github, CheckCircle2, Lock, ChevronDown } from 'lucide-react'
import TiltCard from './TiltCard'
import ProjectPoster from './ProjectPoster'
import { CASE_STUDIES, CASE_STUDY_ORDER } from '../data/caseStudies'
import { SHOWCASE } from '../data/showcase'

const IMG_BASE = import.meta.env.BASE_URL + 'assets/images/'

// Projects with a case study: a poster on the front page and a full page at
// #/work/<slug>. Content lives in src/data/.
const featured = CASE_STUDY_ORDER.map((slug) => ({ ...CASE_STUDIES[slug], show: SHOWCASE[slug] }))

// 2023 practice builds, folded away under "Earlier work".
const projects = [
  {
    id: 2,
    title: 'TinyOne',
    category: 'Front-end',
    image: IMG_BASE + 'tinyone.png',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    problem: 'Needed a clean, minimal app-showcase landing page with fast load time and mobile-first layout.',
    solution: 'Crafted a hand-coded HTML/CSS/JS site with Bootstrap grid, custom animations and zero dependencies beyond Bootstrap.',
    result: 'A light, responsive landing page, published on GitHub Pages.',
    role: 'Solo Front-end Developer',
    features: [
      'Mobile-first responsive layout',
      'Custom CSS animations',
      'Bootstrap grid system',
    ],
    github: 'https://github.com/nahid864',
    live: 'https://nahid864.github.io/tinyone',
  },
  {
    id: 3,
    title: 'e-school',
    category: 'Front-end',
    image: IMG_BASE + 'e-school.png',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    problem: 'Educational platform needed a clear, accessible UI to browse courses and enrol online.',
    solution: 'Designed a multi-section landing page with course cards, instructor profiles, stats counters and a registration form.',
    result: 'A clean, accessible layout with course cards, instructor sections and animated stats (1500+ topics, 1800+ students shown), plus a working online registration form.',
    role: 'Solo Front-end Developer',
    features: [
      'Course browsing cards',
      'Instructor profile sections',
      'Animated stats counters',
      'Online registration form',
    ],
    github: 'https://github.com/nahid864',
    live: 'https://nahid864.github.io/E-school',
  },
  {
    id: 4,
    title: 'Minimo',
    category: 'Front-end',
    image: IMG_BASE + 'minimo.png',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    problem: 'A lifestyle blog needed a minimal, elegant design that puts photography and content front and centre.',
    solution: 'Created a clean masonry-style blog layout with full-width hero images, grid posts and a minimal newsletter section.',
    result: 'A clean, readable blog layout, published on GitHub Pages.',
    role: 'Solo Front-end Developer',
    features: [
      'Masonry-style blog grid',
      'Full-width hero imagery',
      'Newsletter signup section',
      'Typography-led readability',
    ],
    github: 'https://github.com/nahid864',
    live: 'https://nahid864.github.io/Minimo_full/',
  },
]

const filters = ['All', 'Full-stack', 'Laravel', 'Front-end', 'AI']

/**
 * Designed fallback for projects with no screenshot on file. Deliberately
 * reads as a branded graphic rather than imitating a real screenshot — the
 * tech stack is the honest thing to show when the visual isn't available.
 */
function FallbackPoster({ title, emoji, tech = [], accent }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 30% 20%, ${accent}22, transparent 60%),
                     linear-gradient(145deg, #1b1b1b, #121212)`,
      }}
    >
      {/* Faint grid for depth */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
        style={{ background: `${accent}1f`, border: `1px solid ${accent}44` }}
      >
        {emoji}
      </div>
      <p className="relative text-white font-semibold text-sm">{title}</p>
      <div className="relative flex flex-wrap justify-center gap-1.5 px-6">
        {tech.slice(0, 4).map((t) => (
          <span
            key={t}
            className="text-[9px] font-medium text-brand-gray bg-white/5 border border-white/10 rounded px-2 py-0.5"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * The address shown in the mockup's URL bar. It used to print a made-up
 * `azmolnahid.dev/...` for every project — a domain that does not resolve,
 * which reads as a dead portfolio. Now it shows the real address when a
 * project actually has one, and a plain project label when it does not.
 */
function addressLabel(live, title) {
  if (live && live !== '#') {
    try {
      const u = new URL(live)
      return (u.host + u.pathname).replace(/\/$/, '')
    } catch {
      return live
    }
  }
  return title.toLowerCase().replace(/\s+/g, '-')
}

function BrowserMockup({ image, title, emoji = '💻', tech, accent = '#FF5A1F', live }) {
  // Falling back in state (rather than poking at sibling nodes) keeps React as
  // the single source of truth for what's on screen.
  const [imgFailed, setImgFailed] = useState(false)
  const showPoster = !image || imgFailed

  return (
    <div className="rounded-xl overflow-hidden border border-brand-border bg-brand-card shadow-lg">
      {/* Browser chrome */}
      <div className="bg-[#1e1e1e] px-3 py-2 flex items-center gap-2 border-b border-brand-border">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 mx-3 bg-[#2a2a2a] rounded-md px-3 py-1 text-[10px] text-brand-gray truncate">
          {addressLabel(live, title)}
        </div>
      </div>
      {/* Screenshot area */}
      <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
        {image && !imgFailed && (
          <img
            src={image}
            alt={`${title} project screenshot`}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}
        {/* Poster — shown when a project has no screenshot, or the file 404s */}
        {showPoster && (
          <FallbackPoster title={title} emoji={emoji} tech={tech} accent={accent} />
        )}
      </div>
    </div>
  )
}

const STATUS = {
  live: ['Live', 'bg-emerald-400'],
  daily: ['In daily use at my own shop', 'bg-emerald-400'],
  building: ['In development', 'bg-brand-orange'],
  built: ['Built, not yet deployed', 'bg-sky-400'],
}

function FeaturedCard({ p }) {
  const { show } = p
  const [label, dot] = STATUS[p.status]
  return (
    <article className={`reveal group relative ${show.big ? 'md:col-span-2 grid lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-x-10 gap-y-6 items-center' : 'flex flex-col gap-6'}`}>
      <ProjectPoster show={show} />
      <div>
        <p className="text-[17px] font-semibold" style={{ color: show.ink }}>{show.kind}</p>
        <h3 className={`text-white font-bold tracking-tight mt-1 ${show.big ? 'text-3xl md:text-[42px] md:leading-tight' : 'text-[28px] leading-tight'}`}>
          {/* The link covers the whole card, poster included. */}
          <a href={`#/work/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">{p.title}</a>
        </h3>
        <p className="text-brand-gray text-base leading-relaxed mt-3">{show.blurb}</p>
        <p className="flex flex-wrap gap-x-7 gap-y-2 mt-5">
          {show.facts.map(([n, l]) => (
            <span key={l} className="text-brand-gray text-sm"><b className="text-white text-xl font-bold mr-1.5 tabular-nums">{n}</b>{l}</span>
          ))}
        </p>
        <p className="flex items-center gap-2 text-brand-gray text-[13px] font-medium mt-4">
          <span className={`w-2 h-2 rounded-full ${dot}`} />{label}
        </p>
        <p aria-hidden="true" className="inline-block mt-5 text-white font-semibold text-[15px] underline decoration-brand-orange decoration-2 underline-offset-[6px] group-hover:text-brand-orange transition-colors">Read the case study</p>
      </div>
    </article>
  )
}

function ProjectCard({ p, onOpen }) {
  const open = () => onOpen(p)
  return (
    <div
      className="reveal group cursor-pointer scene rounded-xl"
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View case study for ${p.title}`}
    >
      <TiltCard max={6} scale={1.015} className="relative overflow-hidden rounded-xl">
        <BrowserMockup
          image={p.image}
          title={p.title}
          emoji={p.emoji}
          tech={p.tech}
          accent={p.accent}
          live={p.live}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brand-orange/85 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-2 rounded-xl">
          <div className="bg-white/20 rounded-full p-3">
            <ExternalLink className="text-white" size={22} />
          </div>
          <p className="text-white font-semibold text-sm">View details</p>
        </div>
      </TiltCard>
      <div className="mt-3 px-1">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-semibold group-hover:text-brand-orange transition-colors">
            {p.title}
          </h3>
          <span className="text-xs bg-brand-orange/15 text-brand-orange border border-brand-orange/30 rounded-full px-3 py-0.5">
            {p.category}
          </span>
        </div>
        <p className="text-brand-gray text-xs mt-1 line-clamp-1">{p.tech.slice(0, 4).join(' · ')}</p>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState('All')
  const [modal, setModal] = useState(null)
  const closeBtnRef = useRef(null)
  const firstFilterRun = useRef(true)

  const inFilter = (p) => active === 'All' || p.category === active
  const filtered = featured.filter(inFilter)
  const earlier = projects.filter(inFilter)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  /* The observer above fires once and disconnects. Cards that a filter change
     remounts would otherwise stay stuck at opacity:0, so re-run the reveal on
     the grid whenever the active filter changes (skipping the initial mount,
     which the observer already handles on scroll-in). */
  useEffect(() => {
    if (firstFilterRun.current) {
      firstFilterRun.current = false
      return
    }
    const cards = sectionRef.current?.querySelectorAll('.portfolio-grid .reveal')
    cards?.forEach((el, i) => {
      el.classList.remove('visible')
      setTimeout(() => el.classList.add('visible'), i * 60)
    })
  }, [active])

  /* Modal behaviour: lock scroll, close on Escape, and hand focus to the
     dialog then give it back to whatever opened it. */
  useEffect(() => {
    if (!modal) return

    const opener = document.activeElement
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModal(null)
    }
    document.addEventListener('keydown', onKeyDown)

    closeBtnRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [modal])

  return (
    <section id="portfolio" ref={sectionRef} className="py-20 md:py-28 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <p className="section-subheading">My Work</p>
          <h2 className="section-heading">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-brand-gray text-sm sm:text-base max-w-2xl mx-auto mt-3">
            AI agents and harnesses, online shops, and the software that runs restaurants, hospitals and service companies. Open any project for the full story.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 reveal">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === f
                  ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30'
                  : 'bg-brand-card border border-brand-border text-brand-gray hover:border-brand-orange hover:text-brand-orange'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio-grid grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-20">
          {filtered.map((p) => (
            <FeaturedCard key={p.slug} p={p} />
          ))}
        </div>

        {/* Earlier work — 2023 practice builds, kept on the record but folded
            away so they don't compete with the production systems above. */}
        {earlier.length > 0 && (
          <details className="mt-12 group/earlier reveal">
            <summary className="cursor-pointer list-none flex items-center justify-center gap-2 text-brand-gray hover:text-brand-orange transition-colors text-sm font-medium select-none">
              <ChevronDown
                size={16}
                className="transition-transform duration-300 group-open/earlier:rotate-180"
              />
              Earlier work — {earlier.length} practice{' '}
              {earlier.length === 1 ? 'build' : 'builds'} from 2023
            </summary>
            <p className="text-center text-brand-gray/60 text-xs mt-3 max-w-lg mx-auto">
              Static HTML/CSS sites I built while learning. Kept here for the record.
            </p>
            <div className="portfolio-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {earlier.map((p) => (
                <ProjectCard key={p.id} p={p} onOpen={setModal} />
              ))}
            </div>
          </details>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className={`modal-content bg-brand-card border border-brand-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto`}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between p-5 border-b border-brand-border">
              <div>
                <h3 id="project-modal-title" className="text-white font-bold text-lg">
                  {modal.title}
                </h3>
                <span className="text-brand-orange text-xs font-medium">{modal.category}</span>
              </div>
              <button
                ref={closeBtnRef}
                onClick={() => setModal(null)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-brand-gray hover:text-white transition"
                aria-label="Close project details"
              >
                <X size={16} />
              </button>
            </div>

            {/* Screenshot */}
            <div className="p-5 border-b border-brand-border">
              <BrowserMockup
                image={modal.image}
                title={modal.title}
                emoji={modal.emoji}
                tech={modal.tech}
                accent={modal.accent}
                live={modal.live}
              />
            </div>

            {/* Case study */}
            <div className="p-5 space-y-6">
              {/* Meta row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3">
                  <p className="text-brand-gray/60 text-[10px] uppercase tracking-wider mb-1">
                    My Role
                  </p>
                  <p className="text-white text-xs font-semibold">{modal.role}</p>
                </div>
                <div className="bg-brand-bg border border-brand-border rounded-lg p-3">
                  <p className="text-brand-gray/60 text-[10px] uppercase tracking-wider mb-1">
                    Type
                  </p>
                  <p className="text-white text-xs font-semibold">{modal.category}</p>
                </div>
              </div>

              {/* Tech stack as chips */}
              <div>
                <p className="text-brand-orange text-xs font-semibold uppercase tracking-wider mb-2">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {modal.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-medium text-brand-gray bg-brand-bg border border-brand-border rounded-md px-2.5 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* The narrative */}
              {[
                { label: 'The Problem', content: modal.problem },
                { label: 'What I Built', content: modal.solution },
                { label: 'The Outcome', content: modal.result },
              ].map(({ label, content }) => (
                <div key={label}>
                  <p className="text-brand-orange text-xs font-semibold uppercase tracking-wider mb-1">
                    {label}
                  </p>
                  <p className="text-brand-gray text-sm leading-relaxed">{content}</p>
                </div>
              ))}

              {/* Key features */}
              {modal.features?.length > 0 && (
                <div>
                  <p className="text-brand-orange text-xs font-semibold uppercase tracking-wider mb-2">
                    Key Features
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {modal.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-brand-gray text-xs leading-relaxed"
                      >
                        <CheckCircle2 size={13} className="text-brand-orange mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Links — only render a live link when there actually is one */}
              <div className="flex flex-wrap gap-3 pt-2">
                {modal.github && (
                  <a
                    href={modal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-xs flex items-center gap-2"
                  >
                    <Github size={14} /> GitHub
                  </a>
                )}
                {modal.live && modal.live !== '#' ? (
                  <>
                    <a
                      href={modal.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs flex items-center gap-2"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                    {modal.status === 'building' && (
                      <span className="text-brand-orange/80 text-xs flex items-center gap-2 px-2 py-3">
                        <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" />
                        interface still in progress
                      </span>
                    )}
                  </>
                ) : modal.status === 'building' ? (
                  <span className="text-brand-orange text-xs flex items-center gap-2 px-4 py-3">
                    <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" />
                    In active development — launching soon
                  </span>
                ) : modal.status === 'built' ? (
                  <span className="text-emerald-300 text-xs flex items-center gap-2 px-4 py-3">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                    Built and working — not yet deployed publicly
                  </span>
                ) : (
                  <span className="text-brand-gray/50 text-xs flex items-center gap-2 px-4 py-3">
                    <Lock size={13} /> Local build — not deployed yet
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
