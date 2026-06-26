import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { motionEase } from '@/config/theme.config'

interface Props {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center', className }: Props) {
  return (
    <motion.div
      className={cn(align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-xl', className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: motionEase }}
    >
      {eyebrow && (
        <span className={cn('eyebrow mb-4', align === 'center' && 'justify-center')}>
          <span className="w-7 h-px bg-saffron-500/60" /> {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl text-cream-100 leading-[1.12] mt-3">{title}</h2>
      {subtitle && <p className="font-sans text-base md:text-lg text-muted-400 leading-relaxed mt-5">{subtitle}</p>}
    </motion.div>
  )
}
