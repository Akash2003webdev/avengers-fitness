import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Dumbbell, Instagram } from 'lucide-react'
import { getTrainers } from '../lib/supabase'

const FALLBACK_TRAINERS = [
  { id: 1, name: 'Karthik Raja', specialization: 'Strength & Powerlifting', image_url: null, experience: '8 Years', instagram: '' },
  { id: 2, name: 'Priya Devi', specialization: 'Yoga & Flexibility', image_url: null, experience: '6 Years', instagram: '' },
  { id: 3, name: 'Murugan S', specialization: 'Cardio & Weight Loss', image_url: null, experience: '5 Years', instagram: '' },
  { id: 4, name: 'Deepa K', specialization: 'HIIT & Functional Training', image_url: null, experience: '4 Years', instagram: '' },
]

const AVATAR_COLORS = ['#FF0033', '#00D4FF', '#FF6B00', '#9B59B6']

function Avatar({ name, color, imageUrl }) {
  if (imageUrl) {
    return (
      <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-dark-border group-hover:border-neon-red transition-colors duration-300">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
    )
  }
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div
      className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-2xl font-display text-white border-2 border-dark-border group-hover:border-neon-red transition-colors duration-300"
      style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)`, borderColor: color + '33' }}
    >
      {initials}
    </div>
  )
}

export default function Trainers() {
  const [trainers, setTrainers] = useState(FALLBACK_TRAINERS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTrainers().then(({ data, error }) => {
      if (data && data.length > 0) setTrainers(data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <section id="trainers" className="py-24 relative overflow-hidden bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="font-mono text-neon-red text-sm tracking-[4px] uppercase mb-3">The Team</div>
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-wider section-title center">
            MEET YOUR <span className="neon-text-red">COACHES</span>
          </h2>
          <p className="font-body text-gray-500 mt-4 text-lg">
            Certified professionals dedicated to your transformation
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="loader" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trainers.map((trainer, i) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative border border-dark-border bg-dark-card rounded-sm p-6 text-center card-hover cursor-pointer"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm"
                  style={{ boxShadow: 'inset 0 0 30px rgba(255,0,51,0.05)' }}
                />

                <Avatar
                  name={trainer.name}
                  color={AVATAR_COLORS[i % AVATAR_COLORS.length]}
                  imageUrl={trainer.image_url}
                />

                <div className="mt-4">
                  <h3 className="font-display text-white text-xl tracking-wider">{trainer.name}</h3>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Dumbbell className="w-3 h-3 text-neon-red" />
                    <p className="font-mono text-neon-red text-xs tracking-wider">{trainer.specialization}</p>
                  </div>
                  {trainer.experience && (
                    <p className="font-body text-gray-600 text-xs mt-2">{trainer.experience} exp.</p>
                  )}
                </div>

                {trainer.instagram && (
                  <a
                    href={`https://instagram.com/${trainer.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 text-gray-700 hover:text-neon-red transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
