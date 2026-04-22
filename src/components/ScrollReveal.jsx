import { motion } from 'framer-motion'

/**
 * Wrap any element with <ScrollReveal> to get a smooth
 * fade-up-in animation when it enters the viewport.
 *
 * Props:
 *  delay   – stagger delay in seconds (default 0)
 *  y       – vertical offset to animate from (default 40)
 *  once    – only play once (default true)
 */
export default function ScrollReveal({ children, delay = 0, y = 40, once = true, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
