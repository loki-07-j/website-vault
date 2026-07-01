import { motion } from 'framer-motion'
import { motionEase } from '../../config/theme.config'

interface Props {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Scroll-reveal wrapper with the house springy easing. */
export default function Reveal({ children, delay = 0, y = 26, className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, ease: motionEase, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
