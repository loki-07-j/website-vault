const origins = [
  'Darjeeling', 'Assam', 'Nilgiris', 'Uji · Japan', 'Fujian · China',
  'Wuyi Mountains', 'Kashmir', 'Nantou · Taiwan', 'West Lake', 'Coonoor',
]

export default function OriginsMarquee() {
  const row = [...origins, ...origins]
  return (
    <div className="relative overflow-hidden border-y border-ink-600/70 bg-ink-950/60 py-6">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap will-change-transform">
        {row.map((o, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl text-porcelain-100/40">
            {o}
            <span className="h-1.5 w-1.5 rounded-full bg-jade-500/60" />
          </span>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
    </div>
  )
}
