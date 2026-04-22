import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Trophy, Clock, Star } from 'lucide-react'

const STATS = [
  { icon: Users,  value: 500,  suffix: '+',   label: 'Active Members',  color: '#FF0033' },
  { icon: Trophy, value: 250,  suffix: '+',   label: 'Transformations', color: '#FFD700' },
  { icon: Clock,  value: 5,    suffix: ' Yrs',label: 'Experience',      color: '#00D4FF' },
  { icon: Star,   value: 4.9,  suffix: '★',   label: 'Average Rating',  color: '#00FF88' },
]

function Counter({ target, suffix, color, duration = 1800 }) {
  const [count, setCount]   = useState(0)
  const ref                 = useRef(null)
  const started             = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current   = true
        const isDecimal   = target % 1 !== 0
        const steps       = 60
        const increment   = target / steps
        let current       = 0
        const id = setInterval(() => {
          current += increment
          if (current >= target) { setCount(target); clearInterval(id) }
          else setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current))
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={ref} style={{ color }}>{count}{suffix}</span>
}

export default function StatsCounter() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-neon-red/5 via-black to-neon-blue/5" />
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/20 to-transparent" />
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-14 h-14 mx-auto mb-4 rounded-sm flex items-center justify-center"
                style={{ background: stat.color + '15', border: `1px solid ${stat.color}30` }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </motion.div>
              <div className="font-display text-4xl md:text-5xl leading-none">
                <Counter target={stat.value} suffix={stat.suffix} color={stat.color} />
              </div>
              <div className="font-mono text-gray-500 text-xs tracking-widest uppercase mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
