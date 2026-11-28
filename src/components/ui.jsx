import { motion } from 'framer-motion'
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
)
export const Wrap = ({ id, children, className = '' }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}><div className="mx-auto max-w-[1240px] px-5 sm:px-8">{children}</div></section>
)
export const Head = ({ k, title, sub, center }) => (
  <Reveal className={`mb-12 ${center ? 'text-center' : ''}`}>
    <p className="mono text-accent text-xs font-bold mb-3 flex items-center gap-2 justify-inherit"><span className="w-2 h-2 rounded-full bg-accent" />{k}</p>
    <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase leading-none">{title}</h2>
    {sub && <p className={`mt-5 text-lg text-muted max-w-2xl ${center ? 'mx-auto' : ''}`}>{sub}</p>}
  </Reveal>
)

export function ResumeLink({ href, className, children }) {
  const onClick = async e => {
    if (!window.claude?.use) return // normal browser / Vercel: native download via the <a download> attribute
    e.preventDefault() // inside the Claude preview, plain downloads are blocked, so use its save API
    try {
      const d = await window.claude.use('downloads'); if (!d) return
      let blob
      if (href.startsWith('data:')) { const b = atob(href.split(',')[1]); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); blob = new Blob([u], { type: 'application/pdf' }) }
      else blob = await (await fetch(href)).blob()
      await d.save({ filename: 'Arpita_Tiwari_Resume.pdf', data: blob })
    } catch (err) { /* viewer declined */ }
  }
  return <a href={href} download="Arpita_Tiwari_Resume.pdf" onClick={onClick} className={className}>{children}</a>
}
