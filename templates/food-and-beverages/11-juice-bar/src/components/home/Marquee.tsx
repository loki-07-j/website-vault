/** Bold rainbow ticker strip between sections. */
const words = ['COLD-PRESSED', 'NO CONCENTRATE', 'WHOLE FRUIT', 'PRESSED AT 6AM', 'NO ADDED SUGAR', 'DRINK THE RAINBOW']

export default function Marquee({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`overflow-hidden border-y py-4 ${dark ? 'border-white/10 bg-plum-800' : 'border-coconut-200 bg-coconut-100'}`}>
      <div className="flex whitespace-nowrap">
        <div className="flex shrink-0 animate-marquee items-center">
          {Array.from({ length: 2 }).map((_, r) => (
            <span key={r} className="flex items-center">
              {words.map(w => (
                <span key={w} className="flex items-center">
                  <span className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${dark ? 'text-coconut-50' : 'text-plum-ink'}`}>{w}</span>
                  <span className="mx-6 inline-block h-3 w-3 rounded-full bg-berry-grad sm:mx-8" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
