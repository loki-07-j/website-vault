import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { motionEase } from '../../config/theme.config'

interface Props {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({ eyebrow, title, intro, align = 'left', className }: Props) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: motionEase }}
          className={cn('eyebrow', align === 'center' && 'justify-center')}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: motionEase, delay: 0.05 }}
        className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] text-balance"
      >
        {title}
      </motion.h2>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: motionEase, delay: 0.12 }}
          className="mt-5 text-base sm:text-lg leading-relaxed text-sage-400 text-pretty"
        >
          {intro}
        </motion.p>
      )}
    </div>
  )
}
