import { cn } from '../../utils/cn'

interface Props {
  /** show the wordmark text next to the mark */
  withText?: boolean
  className?: string
  markClassName?: string
}

/** AMARA leaf-drop mark + wordmark. */
export default function Logo({ withText = true, className, markClassName }: Props) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-porcelain-100', className)}>
      <svg
        viewBox="0 0 40 40"
        className={cn('h-8 w-8 shrink-0', markClassName)}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="amara-leaf" x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5FC79B" />
            <stop offset="0.55" stopColor="#3FB286" />
            <stop offset="1" stopColor="#2E9070" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="19" stroke="#2A5247" strokeWidth="1" />
        {/* leaf */}
        <path
          d="M20 7C12 11 9 18 11 26c1 4 4 6 9 7 0 0-3-9 0-16 2-5 0-10 0-10Z"
          fill="url(#amara-leaf)"
        />
        <path
          d="M20 7c8 4 11 11 9 19-1 4-4 6-9 7 0 0 3-9 0-16-2-5 0-10 0-10Z"
          fill="url(#amara-leaf)"
          opacity="0.45"
        />
        {/* vein */}
        <path d="M20 9v22" stroke="#0A1714" strokeWidth="1.1" strokeLinecap="round" opacity="0.5" />
      </svg>
      {withText && (
        <span className="font-display text-xl tracking-[0.28em] leading-none">AMARA</span>
      )}
    </span>
  )
}
