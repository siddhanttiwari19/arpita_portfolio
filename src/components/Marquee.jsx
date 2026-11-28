const items = ['4+ Projects Completed','5 Certifications','12 Months US Recruiting Experience','MBA Marketing / HR','Direct Sales – Pouche','Affiliate Marketing – Guppy Moms','HR App Research','BYJU’S Customer Survey','MS Excel Reporting']
export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="bg-dark text-white border-y border-line overflow-hidden py-5" role="marquee" aria-label="Highlights">
      <div className="marquee flex w-max">
        {row.map((t, i) => (
          <span key={i} className="mono text-sm sm:text-base font-bold whitespace-nowrap flex items-center">{t}<span className="mx-8 text-accent">●</span></span>
        ))}
      </div>
    </div>
  )
}
