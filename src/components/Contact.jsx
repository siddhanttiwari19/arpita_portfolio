import { Wrap, Head, Reveal, ResumeLink } from './ui'
import { P } from '../data'
export default function Contact() {
  const items = [['Email', P.email, `mailto:${P.email}`], ['Phone', P.phone, `tel:${P.phone.replace(/-/g, '')}`], ['LinkedIn', 'Arpita Tiwari', P.linkedin], ['Location', P.location]]
  return (
    <Wrap id="contact" className="bg-surface">
      <Head k="08 / Contact" title="Let’s Work Together" sub="Open to internships and opportunities in marketing and HR." />
      <div className="grid lg:grid-cols-2 gap-7">
        <Reveal><div className="grid sm:grid-cols-2 gap-5">
          {items.map(([k, v, h]) => { const c = (<><p className="mono text-accent text-xs font-bold">{k}</p><p className="font-semibold mt-2 break-words">{v}</p></>)
            return h ? <a key={k} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card p-6">{c}</a> : <div key={k} className="card p-6">{c}</div> })}
        </div></Reveal>
        <Reveal delay={0.1}><div className="bg-dark text-white rounded-2xl p-8 sm:p-10 h-full flex flex-col justify-center items-start gap-5" style={{ backgroundImage: 'radial-gradient(circle at 90% 0%, rgba(250,90,31,.35), transparent 50%)' }}>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tighter uppercase leading-tight">Have an opportunity? <span className="text-accent">Let’s talk.</span></h3>
          <div className="flex flex-wrap gap-4"><a href={`mailto:${P.email}`} className="btn btn-fill">Send Email</a><ResumeLink href={P.resume} className="btn text-white hover:bg-accent">Download Resume ↓</ResumeLink></div>
        </div></Reveal>
      </div>
    </Wrap>
  )
}
