import { Wrap, Head, Reveal } from './ui'
import { P, education, experience, projects, skills, certs, extra } from '../data'
import { img } from '../images'

export const About = () => (
  <Wrap id="about" className="bg-surface">
    <Head k="01 / About" title="About Me" />
    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
      <Reveal><p className="text-lg sm:text-xl leading-relaxed text-muted">{P.about}</p></Reveal>
      <Reveal delay={0.1}><div className="grid gap-4">
        {Object.entries(skills).map(([k, v]) => (<div key={k} className="card p-5"><p className="mono text-accent text-xs font-bold mb-3">{k}</p>
          <div className="flex flex-wrap gap-2">{v.map(s => <span key={s} className="chip">{s}</span>)}</div></div>))}
      </div></Reveal>
    </div>
  </Wrap>
)

export const Education = () => (
  <Wrap id="education">
    <Head k="02 / Education" title="Education" />
    <div className="grid md:grid-cols-3 gap-6">
      {education.map((e, i) => (<Reveal key={e.t} delay={i * 0.08} className="h-full"><div className="card p-7 h-full">
        <p className="mono text-accent text-xs font-bold">{e.y || 'Schooling'}</p>
        <h3 className="text-xl font-bold mt-3 leading-snug">{e.t}</h3><p className="text-muted mt-2">{e.s}</p>
        {e.n && <p className="mono text-[11px] mt-4 text-deep font-bold">{e.n}</p>}</div></Reveal>))}
    </div>
  </Wrap>
)

export const Experience = () => (
  <Wrap id="experience" className="bg-surface">
    <Head k="03 / Experience" title="Professional Experience" />
    {experience.map(e => (<Reveal key={e.t}><div className="card p-7 sm:p-10">
      <div className="flex flex-wrap justify-between gap-3"><div><h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{e.t}</h3><p className="mono text-accent text-sm font-bold mt-2">{e.s}</p></div>
        <span className="chip self-start">{e.y}</span></div>
      <ul className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-3 text-muted">{e.p.map(x => <li key={x} className="flex gap-3"><span className="text-accent font-bold">→</span>{x}</li>)}</ul>
    </div></Reveal>))}
  </Wrap>
)

const Media = ({ m }) => {
  if (m === 'pouche') return <div className="h-56 bg-[#fbe4e6] grid place-items-center"><img src={img.poucheLogo} alt="Pouche logo" className="h-48 object-contain" /></div>
  if (m === 'byjus') return <div className="h-56 grid place-items-center bg-dark text-white text-center" style={{ backgroundImage: 'radial-gradient(circle at 80% 0%, rgba(250,90,31,.4), transparent 55%)' }}><div><p className="mono text-accent text-xs font-bold">Survey Research</p><p className="text-3xl font-extrabold tracking-tighter mt-2">BYJU’S APP</p><p className="mono text-[11px] text-white/60 mt-2">Customer Preference Study</p></div></div>
  return <img src={img[m]} alt="" loading="lazy" className="h-56 w-full object-cover" />
}
export const Projects = () => (
  <Wrap id="projects">
    <Head k="04 / Projects" title="Projects" sub="Hands-on work across sales, research and digital marketing." />
    <div className="grid md:grid-cols-2 gap-7">
      {projects.map((p, i) => (<Reveal key={p.t} delay={(i % 2) * 0.1} className="h-full"><article className="card overflow-hidden h-full flex flex-col">
        <Media m={p.media} />
        <div className="p-7 flex-1 flex flex-col"><p className="mono text-accent text-xs font-bold">{p.d}</p>
          <h3 className="text-2xl font-bold tracking-tight mt-2 mb-4">{p.t}</h3>
          <ul className="space-y-2 text-muted text-[15px] flex-1">{p.p.map(x => <li key={x} className="flex gap-3"><span className="text-accent">→</span>{x}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-2">{p.tag.map(t => <span key={t} className="chip">{t}</span>)}</div></div>
      </article></Reveal>))}
    </div>
  </Wrap>
)

export const Certifications = () => (
  <Wrap id="certifications" className="bg-surface">
    <Head k="05 / Certifications" title="Certifications" sub="Verified credentials – click any card to view the original certificate." />
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {certs.map((c, i) => {
        const inner = (<>
          <div className="bg-white border-b border-line aspect-[4/3] grid place-items-center"><img src={img[c.k]} alt={c.t} loading="lazy" className="max-h-full max-w-full object-contain" /></div>
          <div className="p-6"><p className="mono text-accent text-[11px] font-bold">{c.by} · {c.d}</p>
            <h3 className="font-bold text-lg mt-2 leading-snug">{c.t}</h3>
            {c.url && <p className="mono text-xs font-bold mt-4">View Credential ↗</p>}</div></>)
        return (<Reveal key={c.t} delay={(i % 3) * 0.08} className="h-full">
          {c.url ? <a href={c.url} target="_blank" rel="noreferrer" className="card overflow-hidden block h-full">{inner}</a> : <div className="card overflow-hidden h-full">{inner}</div>}
        </Reveal>)
      })}
    </div>
  </Wrap>
)

export const Extra = () => (
  <Wrap id="extra-curricular">
    <Head k="06 / Extra-Curricular" title="Extra-Curricular" />
    <div className="grid md:grid-cols-2 gap-7">
      {extra.map((e, i) => (<Reveal key={e.t} delay={i * 0.1} className="h-full"><div className="card p-8 h-full">
        <p className="mono text-accent text-xs font-bold">{e.s}</p><h3 className="text-2xl font-bold tracking-tight mt-3">{e.t}</h3><p className="text-muted mt-3">{e.n}</p></div></Reveal>))}
    </div>
    <div className="mt-8"><a href="#gallery" className="btn btn-line">View Photo Gallery ↓</a></div>
  </Wrap>
)
