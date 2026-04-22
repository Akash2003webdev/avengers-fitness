import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, Star, Zap } from 'lucide-react'
import { getPlans } from '../lib/supabase'

const FALLBACK_PLANS = [
  {
    id: 1,
    name: 'Monthly',
    price: 999,
    features: ['Full Gym Access', 'Locker Room', 'Free Weights', 'Cardio Equipment', 'Member App'],
    badge: null,
  },
  {
    id: 2,
    name: 'Quarterly',
    price: 2499,
    features: ['Everything in Monthly', 'Personal Trainer (2x/month)', 'Diet Consultation', 'Body Composition Analysis', 'Priority Booking'],
    badge: 'Popular',
  },
  {
    id: 3,
    name: 'Yearly',
    price: 7999,
    features: ['Everything in Quarterly', 'Unlimited PT Sessions', 'Nutrition Plan', 'Supplement Discount 20%', 'Guest Passes (4)', 'Free T-Shirt'],
    badge: 'Best Value',
  },
]

export default function Plans() {
  const [plans, setPlans] = useState(FALLBACK_PLANS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPlans().then(({ data, error }) => {
      if (data && data.length > 0) {
        setPlans(data.map(p => ({ ...p, features: Array.isArray(p.features) ? p.features : (p.features ? p.features.split(',').map(f => f.trim()) : []) })))
      }
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="plans" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-black to-dark" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="font-mono text-neon-red text-sm tracking-[4px] uppercase mb-3">Membership</div>
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-wider section-title center">
            CHOOSE YOUR PLAN
          </h2>
          <p className="font-body text-gray-500 mt-4 text-lg max-w-xl mx-auto">
            Transparent pricing. No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="loader" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-sm border p-8 transition-all duration-300 ${
                  plan.badge === 'Popular'
                    ? 'border-neon-red bg-gradient-to-b from-neon-red/10 to-dark-card'
                    : 'border-dark-border bg-dark-card hover:border-neon-red/50'
                }`}
                style={plan.badge === 'Popular' ? { boxShadow: '0 0 30px rgba(255,0,51,0.2)' } : {}}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className={`px-4 py-1 text-xs font-mono tracking-widest uppercase rounded-full ${
                      plan.badge === 'Popular' ? 'bg-neon-red text-white' : 'bg-neon-blue text-black'
                    }`}>
                      {plan.badge === 'Popular' ? <><Star className="w-3 h-3 inline mr-1" fill="white" />{plan.badge}</> : plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div className="font-mono text-gray-500 text-xs tracking-[3px] uppercase mb-2">{plan.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-gray-500 text-lg">₹</span>
                    <span className="font-display text-white text-6xl">{plan.price?.toLocaleString()}</span>
                    <span className="font-body text-gray-500 text-sm">/{plan.name.toLowerCase() === 'monthly' ? 'mo' : plan.name.toLowerCase() === 'quarterly' ? 'qtr' : 'yr'}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {(plan.features || []).map((f, fi) => (
                    <li key={fi} className="flex items-center gap-3 font-body text-gray-300 text-sm">
                      <Check className="w-4 h-4 text-neon-red flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    document.querySelector('#join')?.scrollIntoView({ behavior: 'smooth' })
                    // store selected plan in session
                    sessionStorage.setItem('selectedPlan', plan.name)
                  }}
                  className={`w-full py-3 rounded-sm font-display tracking-widest text-lg transition-all duration-300 ${
                    plan.badge === 'Popular'
                      ? 'btn-neon-red'
                      : 'btn-outline-red'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 font-mono text-xs mt-8 tracking-widest"
        >
          * All plans include free locker. Registration fee: ₹500 (one-time)
        </motion.p>
      </div>
    </section>
  )
}
