import { cn } from '../../utils/cn'

interface Props {
  withText?: boolean
  className?: string
  markClassName?: string
  /** use light text (for dark backgrounds) */
  light?: boolean
}

/**
 * VIVID — premium ring emblem: a thin double-ring badge enclosing a refined
 * droplet, with a citrus-segment cut and a single tasteful gradient.
 */
export default function Logo({ withText = true, className, markClassName, light }: Props) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg viewBox="0 0 44 44" className={cn('h-9 w-9 shrink-0', markClassName)} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="vivid-grad" x1="10" y1="6" x2="34" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF3D7F" />
            <stop offset="0.5" stopColor="#FF7A18" />
            <stop offset="1" stopColor="#FFC107" />
          </linearGradient>
        </defs>

        {/* outer thin ring */}
        <circle cx="22" cy="22" r="20.5" stroke={light ? 'rgba(255,255,255,0.35)' : '#1E0A20'} strokeWidth="1" />
        {/* inner ring */}
        <circle cx="22" cy="22" r="17" stroke="url(#vivid-grad)" strokeWidth="1.4" />

        {/* refined droplet */}
        <path
          d="M22 9.5c0 0 8 7.6 8 13.2a8 8 0 0 1-16 0C14 17.1 22 9.5 22 9.5Z"
          fill="url(#vivid-grad)"
        />
        {/* citrus-segment cut (negative space) */}
        <path d="M22 16.5c-3.4 2.8-5 5-5 6.7a5 5 0 0 0 5 5Z" fill={light ? '#160516' : '#FFFDFA'} opacity="0.92" />
        {/* highlight */}
        <circle cx="25" cy="20.5" r="1.5" fill="#fff" opacity="0.8" />
      </svg>

      {withText && (
        <span className={cn(
          'font-display text-2xl font-extrabold tracking-[-0.02em]',
          light ? 'text-coconut-50' : 'text-plum-ink',
        )}>
          VIVID
        </span>
      )}
    </span>
  )
}
