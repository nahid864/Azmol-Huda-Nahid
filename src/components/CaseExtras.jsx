import { useEffect, useRef } from 'react'

const P = import.meta.env.BASE_URL + 'assets/images/projects/'

function Block({ title, intro, children }) {
  return (
    <section className="py-14 md:py-20 border-t border-brand-border">
      <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">{title}</h2>
      {intro && <p className="text-brand-gray text-base leading-relaxed mt-4 max-w-3xl">{intro}</p>}
      {children}
    </section>
  )
}

const STEPS = [
  ['Scope', 'The request becomes a written brief with clear limits.'],
  ['Plan', 'Files, steps and tests are agreed before any code.'],
  ['My approval', 'Writing code always waits for a click from me.', true],
  ['Code and review', 'Work happens in a private copy, so a failed run leaves the project untouched.'],
  ['Test', 'Tests run on the final code. Only then is the diff applied, once.'],
]

/** Two full pages in a window that scrolls as the reader scrolls. */
function Tour({ src, title, height, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const move = () => {
      raf = 0
      const small = window.innerWidth < 1024
      const r = (small ? root.querySelector('.tour-view') : root).getBoundingClientRect()
      const p = small
        ? (window.innerHeight * 0.75 - r.top) / (window.innerHeight * 0.9)
        : (96 - r.top) / (r.height - window.innerHeight)
      root.querySelectorAll('.tour-view img').forEach((el) => {
        const room = Math.max(0, el.offsetHeight - (el.parentElement.clientHeight - el.offsetTop))
        el.style.transform = `translateY(${calm ? 0 : -room * Math.min(1, Math.max(0, p))}px)`
      })
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(move) }
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    kick()
    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} className="tour" style={{ '--h': height }}>
      <div className="tour-text">
        <h3 className="text-white text-2xl font-semibold">{title}</h3>
        {children}
      </div>
      <div className="tour-view">
        <div className="tour-win"><img src={`${P}nui-dev/${src}.webp`} alt={`Full home page of ${title}`} loading="lazy" /></div>
        <div className="tour-phone"><img src={`${P}nui-dev/${src}-phone.webp`} alt={`${title} on a phone`} loading="lazy" /></div>
      </div>
    </div>
  )
}

function NuiDev() {
  const p = 'text-brand-gray text-base leading-relaxed mt-3'
  return (
    <>
      <Block title="How a change gets made" intro="A coding agent will happily say it is finished. What is usually missing is everything around it. This is the path every change takes.">
        <ol className="grid md:grid-cols-5 gap-1 mt-9 rounded-2xl overflow-hidden">
          {STEPS.map(([t, b, gate]) => (
            <li key={t} className={`p-5 ${gate ? 'bg-brand-orange text-[#160500]' : 'bg-brand-card text-white'}`}>
              <h3 className="font-semibold text-lg">{t}</h3>
              <p className={`text-sm leading-relaxed mt-2 ${gate ? '' : 'text-brand-gray'}`}>{b}</p>
            </li>
          ))}
        </ol>
      </Block>
      <Block title="What it has built so far" intro="Demo projects, made to find out what the harness can and cannot do. Keep scrolling: the page inside the window moves with you.">
        <Tour src="bazar-laravel" title="Nui Bazar, in Laravel" height="260vh">
          <p className={p}>An online grocery with cash on delivery, built from a written brief in small runs. Shoppers get categories, search, cart, checkout and order history. The owner manages products, stock, prices and order status.</p>
          <p className={p}>24 demo products, 6 categories, 27 routes. Photos are openly licensed: <a className="text-white underline underline-offset-4" href={`${import.meta.env.BASE_URL}assets/nui-bazar-credits.html`}>photo credits</a>.</p>
        </Tour>
        <Tour src="bazar-fastapi" title="Nui Bazar, in FastAPI" height="200vh">
          <p className={p}>The first version of the same idea, in Python: foundation, catalogue, accounts, cart, admin, then polish and security. I built it twice to see whether the harness could work in two different stacks.</p>
          <p className={p}>On the way its own security pipeline caught shop data written into the page unescaped, which was then fixed.</p>
        </Tour>
        <p className="text-brand-gray text-sm mt-10">Nui Bazar is a demo, not a real business.</p>
      </Block>
    </>
  )
}

const PHASES = ['Brief', 'Research', 'Concepts', '*Script and fact check', 'Voice', 'Storyboard', 'Critique', 'Sound', 'Render', '*Quality check', 'Done']
const CHANNELS = [
  ['Animal life', 'How animals really work', 1, 5],
  ['History', 'Short stories from the past', 7, 11],
  ['Archive', 'Old photographs and maps', 4, 9],
  ['Tech', 'Software ideas, explained simply', 3, 6],
]

function NuiStudio() {
  return (
    <>
      <Block title="From a topic to a finished video" intro="Eleven phases. The two highlighted ones can stop a video: a claim that cannot be matched to a researched fact holds it, and so do drawings that average under 6 out of 10.">
        <ol className="flex flex-wrap gap-1.5 mt-8">
          {PHASES.map((x) => (
            <li key={x} className={`px-4 py-2.5 rounded-lg text-[15px] font-medium ${x[0] === '*' ? 'bg-brand-orange text-[#160500]' : 'bg-brand-card text-white'}`}>{x.replace('*', '')}</li>
          ))}
        </ol>
      </Block>
      <Block title="Four kinds of channel, each in two languages" intro="The Bangla version is not a new soundtrack. Captions are part of the picture, so it is rendered again from the same storyboard.">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-6 mt-9">
          {CHANNELS.map(([name, line, a, b]) => (
            <div key={name}>
              <div className="grid grid-cols-2 gap-2">
                {[a, b].map((n) => <img key={n} src={`${P}nui-studio/cover-${n}.webp`} alt="Cover from this studio" loading="lazy" className="w-full aspect-[9/16] object-cover rounded-lg" />)}
              </div>
              <h3 className="text-white font-semibold text-lg mt-4">{name}</h3>
              <p className="text-brand-gray text-sm mt-1">{line}</p>
            </div>
          ))}
        </div>
      </Block>
    </>
  )
}

export const EXTRAS = { 'nui-dev': NuiDev, 'nui-studio': NuiStudio }
