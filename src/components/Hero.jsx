import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { P } from '../data'
import { img } from '../images'
const Count = ({ to }) => {
  const [v, setV] = useState(0)
  useEffect(() => { let s, r; const step = t => { s ??= t; const p = Math.min(1, (t - s) / 1400); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) r = requestAnimationFrame(step) }; r = requestAnimationFrame(step); return () => cancelAnimationFrame(r) }, [to])
  return <>{v}</>
}
const Chip = ({ children, cls }) => (
  <div className={`absolute animate-float mono text-xs font-bold bg-dark text-white border border-white/10 rounded-lg px-4 py-3 shadow-xl ${cls}`}><span className="text-accent mr-2">▮</span>{children}</div>
)
export default function Hero() {
  const stats = [[4, 'Projects Completed'], [5, 'Certifications'], [12, 'Months Recruiting Exp.']]
  return (
    <section id="home" className="pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mono text-accent font-bold text-sm flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />Hello, I’m</p>
          <h1 className="mt-5 text-[clamp(2.8rem,8.4vw,6.6rem)] font-extrabold tracking-tighter leading-[0.95]">{P.first}<br className="sm:hidden" /> {P.last}</h1>
          <p className="mono text-deep font-bold text-sm sm:text-xl mt-6">Marketing Analyst | HR &amp; Recruitment Enthusiast</p>
          <p className="mt-6 text-lg sm:text-xl text-muted max-w-xl leading-relaxed">MBA Marketing / HR student turning customer research, recruitment experience and hands-on sales into practical business growth.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-fill">View Projects →</a>
            <a href="#experience" className="btn btn-line">Professional Experience</a>
          </div>
          <div className="mt-12 pt-8 border-t border-line grid grid-cols-3 gap-4 max-w-xl">
            {stats.map(([n, l]) => (<div key={l}><p className="font-mono font-bold text-3xl sm:text-5xl text-accent"><Count to={n} /> +</p><p className="mono text-[10px] sm:text-xs text-muted mt-2">{l}</p></div>))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative max-w-md w-full mx-auto lg:ml-auto my-6">
          <div className="relative bg-dark rounded-3xl pt-12 pb-8 px-6 sm:px-8 text-white shadow-2xl" style={{ backgroundImage: 'radial-gradient(circle at 90% 0%, rgba(250,90,31,.35), transparent 45%)' }}>
            <img src={img.profile} alt={P.name} className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover object-top mx-auto border-4 border-accent ring-8 ring-white/5" />
            <h3 className="text-center text-2xl sm:text-3xl font-bold uppercase tracking-tight mt-6">{P.name}</h3>
            <p className="mono text-[11px] font-bold text-accent border border-accent/60 bg-accent/10 rounded-md px-4 py-2 w-fit mx-auto mt-3">MBA Marketing / HR</p>
            <p className="mono text-xs text-white/70 text-center mt-3">Aspiring Marketing Analyst</p>
            <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm">
              {[['Core Focus:', 'Marketing & HR'], ['Methodology:', 'Research & Analysis'], ['Status:', 'Open for Opportunities']].map(([a, b], i) => (
                <div key={a} className="flex justify-between gap-3"><span className="mono text-xs text-white/60">{a}</span><span className={`font-mono font-bold text-right ${i === 2 ? 'text-accent' : ''}`}>{b}</span></div>))}
            </div>
          </div>
          <Chip cls="-top-4 -left-2 sm:-left-8">EXCEL</Chip>
          <Chip cls="top-1/2 -right-2 sm:-right-10 [animation-delay:1s]">MARKETING</Chip>
          <Chip cls="bottom-24 -left-2 sm:-left-10 [animation-delay:2s]">RECRUITING</Chip>
          <Chip cls="-bottom-4 right-2 sm:-right-4 [animation-delay:3s]">HR</Chip>
        </motion.div>
      </div>
    </section>
  )
}
