import { useEffect, useRef, useState } from 'react'
import { Wrap, Head } from './ui'
import { gallery } from '../images'
export default function Gallery() {
  const n = gallery.length, [i, setI] = useState(0), [hover, setHover] = useState(false), t0 = useRef(null)
  const go = d => setI(v => (v + d + n) % n)
  useEffect(() => { if (hover) return; const id = setInterval(() => go(1), 4200); return () => clearInterval(id) }, [hover])
  const off = k => { let d = (k - i + n) % n; if (d > n / 2) d -= n; return d }
  const Btn = ({ d, children }) => <button onClick={() => go(d)} className="mono text-sm font-bold bg-[#232323] text-white rounded-lg px-6 py-4 hover:bg-accent transition shrink-0">{children}</button>
  return (
    <Wrap id="gallery" className="!bg-bg2 overflow-hidden">
      <Head center k="07 / Gallery" title="Photo Gallery" sub="A glimpse into my projects, events and professional journey." />
      <div className="flex items-center gap-6" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onTouchStart={e => (t0.current = e.touches[0].clientX)} onTouchEnd={e => { const d = e.changedTouches[0].clientX - t0.current; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1) }}>
        <div className="hidden lg:block"><Btn d={-1}>‹ ← Previous</Btn></div>
        <div className="relative flex-1 h-[470px] sm:h-[540px]">
          {gallery.map((g, k) => {
            const d = off(k), a = Math.abs(d)
            return (<figure key={g.src + k} className={`absolute top-1/2 left-1/2 w-[78%] max-w-[380px] h-[440px] sm:h-[500px] rounded-2xl overflow-hidden bg-[#141414] transition-all duration-500 ${d === 0 ? 'border-[3px] border-accent shadow-[0_20px_60px_rgba(250,90,31,.3)]' : 'border border-white/10 cursor-pointer'} ${a === 1 ? 'max-sm:opacity-0 opacity-70' : ''} ${a > 1 ? 'opacity-0 pointer-events-none' : ''}`}
              style={{ transform: `translate(calc(-50% + ${d * 68}%), -50%) scale(${d === 0 ? 1 : 0.82})`, zIndex: 10 - a }} onClick={() => d !== 0 && setI(k)}>
              <img src={g.src} alt={g.cap} loading="lazy" className="w-full h-full object-contain" />
              {d === 0 && <figcaption className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-black/85 to-transparent text-white mono text-[11px] text-center leading-relaxed normal-case tracking-wide">{g.cap}</figcaption>}
            </figure>)
          })}
        </div>
        <div className="hidden lg:block"><Btn d={1}>Next → ›</Btn></div>
      </div>
      <div className="flex lg:hidden justify-center gap-4 mt-6"><Btn d={-1}>← Prev</Btn><Btn d={1}>Next →</Btn></div>
      <div className="flex justify-center gap-2 mt-8">{gallery.map((_, k) => <button key={k} aria-label={`Photo ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? 'w-8 bg-accent' : 'w-2 bg-black/20'}`} />)}</div>
    </Wrap>
  )
}
