import { useEffect, useState } from 'react'
import { links, P } from '../data'
import { ResumeLink } from './ui'
export default function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home'), [prog, setProg] = useState(0)
  const [theme, setTheme] = useState(() => {
    try { const t = localStorage.getItem('theme'); if (t) return t } catch (e) {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch (e) {}
  }, [theme])
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      setProg(Math.min(100, (window.scrollY / Math.max(1, h.scrollHeight - window.innerHeight)) * 100))
      let cur = 'home'
      links.forEach(([, id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 160) cur = id })
      if (document.getElementById('gallery')?.getBoundingClientRect().top < 160 && cur === 'extra-curricular') cur = 'extra-curricular'
      setActive(cur)
    }
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f)
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('resize', f) }
  }, [])
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-50 bg-bg/95 backdrop-blur border-b border-line" style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 94%, transparent)' }}>
      <div className="absolute top-0 left-0 h-[3px] bg-accent transition-[width] duration-150" style={{ width: prog + '%' }} />
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <span className="w-11 h-11 rounded-lg bg-accent text-white grid place-items-center font-extrabold text-lg">{P.initials}</span>
          <span className="leading-tight"><span className="block font-bold uppercase text-sm sm:text-base">{P.name}</span><span className="mono text-accent text-[10px]">Portfolio</span></span>
        </a>
        <nav className="hidden min-[1180px]:flex items-center gap-6 2xl:gap-8">
          {links.map(([n, id]) => (
            <a key={id} href={`#${id}`} className={`font-mono uppercase tracking-[0.12em] 2xl:tracking-[0.16em] text-[11.5px] 2xl:text-xs font-medium py-2 border-b-2 whitespace-nowrap transition ${active === id ? 'text-accent border-accent' : 'border-transparent hover:text-accent'}`}>{n}</a>))}
        </nav>
        <div className="flex items-center gap-3 ml-auto min-[1180px]:ml-0 shrink-0"><button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'}
          className="mono text-xs font-bold border border-line rounded-lg w-11 h-11 flex items-center justify-center hover:border-accent hover:text-accent transition">
          <span className="text-base leading-none">{theme === 'dark' ? '☀' : '☾'}</span></button>
        <a href="#contact" className="hidden 2xl:inline-flex mono text-xs font-bold border-2 border-accent rounded-lg px-6 py-3 hover:bg-accent hover:text-white transition">Let’s Talk</a>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="min-[1180px]:hidden w-11 h-11 grid place-items-center border border-line rounded-lg text-xl">{open ? '✕' : '☰'}</button>
        </div>
      </div>
      {open && (
        <div className="min-[1180px]:hidden border-t border-line bg-bg px-5 pb-6 pt-3 flex flex-col">
          {links.map(([n, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`mono text-sm py-3 border-b border-line ${active === id ? 'text-accent' : ''}`}>{n}</a>)}
          <a href="#gallery" onClick={() => setOpen(false)} className="mono text-sm py-3 border-b border-line">Gallery</a>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-fill mt-5">Let’s Talk</a>
          <ResumeLink href={P.resume} className="btn btn-line mt-3">Download Resume ↓</ResumeLink>
        </div>)}
    </header>
  )
}
