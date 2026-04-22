import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { getTestimonials } from '../lib/supabase'

const FALLBACK = [
  { id: 1, name: 'Arun Kumar', rating: 5, review: 'Lost 15kg in 3 months! The trainers are incredibly supportive and the equipment is top-notch. Best gym in Sattur by far.', duration: '6 months member' },
  { id: 2, name: 'Kavitha M', rating: 5, review: 'Avengers Fitness changed my life. The yoga classes are amazing and the atmosphere is so motivating. Highly recommend!', duration: '1 year member' },
  { id: 3, name: 'Suresh R', rating: 5, review: 'The powerlifting zone is fantastic. Karthik sir helped me improve my deadlift from 80kg to 140kg. Incredible coaching!', duration: '8 months member' },
  { id: 4, name: 'Meena P', rating: 4, review: 'Clean facilities, professional staff, and affordable plans. Exactly what Sattur needed. My whole family is a member now!', duration: '4 months member' },
]

function Stars({ rating }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(s => (
        <Star key={s} className={`w-4 h-4 ${s <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700 fill-gray-700'}`} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [reviews, setReviews] = useState(FALLBACK)
  const [loading, setLoading] = useState(true)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    getTestimonials().then(({ data }) => {
      if (data && data.length > 0) setReviews(data)
      setLoading(false)
    }).catch(() => setLoading(false))

    const t = setInterval(() => setCurrent(c => (c + 1) % reviews.length), 5000)
    return () => clearInterval(t)
  }, [reviews.length])

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-neon-red text-sm tracking-[4px] uppercase mb-3">Social Proof</div>
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-wider section-title center">
            SUCCESS <span className="neon-text-red">STORIES</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="loader" /></div>
        ) : (
          <>
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-2 gap-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="border border-dark-border bg-dark-card p-6 rounded-sm relative card-hover"
                >
                  <Quote className="w-8 h-8 text-neon-red/20 absolute top-4 right-4" fill="currentColor" />
                  <Stars rating={review.rating} />
                  <p className="font-body text-gray-300 mt-4 text-base leading-relaxed">"{review.review}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neon-red/20 flex items-center justify-center font-display text-neon-red text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display text-white tracking-wider">{review.name}</div>
                      {review.duration && <div className="font-mono text-gray-600 text-xs">{review.duration}</div>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden relative">
              <div className="overflow-hidden">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  className="border border-dark-border bg-dark-card p-6 rounded-sm"
                >
                  <Stars rating={reviews[current].rating} />
                  <p className="font-body text-gray-300 mt-4 text-base leading-relaxed">"{reviews[current].review}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neon-red/20 flex items-center justify-center font-display text-neon-red">
                      {reviews[current].name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display text-white tracking-wider">{reviews[current].name}</div>
                      {reviews[current].duration && <div className="font-mono text-gray-600 text-xs">{reviews[current].duration}</div>}
                    </div>
                  </div>
                </motion.div>
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-neon-red w-6' : 'bg-gray-700'}`}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
