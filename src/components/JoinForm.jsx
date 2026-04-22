import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, Mail, CheckCircle, Loader } from 'lucide-react'
import { addMember, getPlans } from '../lib/supabase'

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'
const FALLBACK_PLANS = ['Monthly', 'Quarterly', 'Yearly']

export default function JoinForm() {
  const [plans, setPlans] = useState(FALLBACK_PLANS)
  const [form, setForm] = useState({ name: '', phone: '', email: '', plan: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    getPlans().then(({ data }) => {
      if (data && data.length > 0) setPlans(data.map(p => p.name))
    })
    const saved = sessionStorage.getItem('selectedPlan')
    if (saved) setForm(f => ({ ...f, plan: saved }))
  }, [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Valid 10-digit phone required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.plan) e.plan = 'Please select a plan'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    try {
      const { error } = await addMember(form)
      if (error) throw error
      setSuccess(true)
      sessionStorage.removeItem('selectedPlan')
      // Optional WhatsApp redirect
      setTimeout(() => {
        const msg = encodeURIComponent(`Hi Avengers Fitness! My name is ${form.name}. I just registered for the ${form.plan} plan. Looking forward to joining!`)
        window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank')
      }, 1500)
    } catch (err) {
      console.error(err)
      alert('Something went wrong. Please try again or call us directly.')
    }
    setLoading(false)
  }

  const handleChange = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors(er => ({ ...er, [field]: '' }))
  }

  return (
    <section id="join" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-black/95 to-dark" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="font-mono text-neon-red text-sm tracking-[4px] uppercase mb-3">Enroll Today</div>
          <h2 className="font-display text-white text-5xl md:text-6xl tracking-wider">
            START YOUR <span className="neon-text-red">JOURNEY</span>
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 border border-neon-red/30 rounded-sm bg-neon-red/5 px-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5 }}
              >
                <CheckCircle className="w-16 h-16 text-neon-red mx-auto mb-4" />
              </motion.div>
              <h3 className="font-display text-white text-3xl tracking-wider mb-2">YOU'RE IN!</h3>
              <p className="font-body text-gray-400 text-lg mb-2">Welcome to Avengers Fitness, {form.name}!</p>
              <p className="font-mono text-neon-red text-sm tracking-widest">Redirecting to WhatsApp...</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="border border-dark-border bg-dark-card rounded-sm p-8 space-y-5"
            >
              {/* Name */}
              <div>
                <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="John Doe"
                    className="neon-input w-full pl-10 pr-4 py-3 rounded-sm text-sm"
                  />
                </div>
                {errors.name && <p className="text-neon-red text-xs mt-1 font-mono">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="9876543210"
                    maxLength={10}
                    className="neon-input w-full pl-10 pr-4 py-3 rounded-sm text-sm"
                  />
                </div>
                {errors.phone && <p className="text-neon-red text-xs mt-1 font-mono">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="john@example.com"
                    className="neon-input w-full pl-10 pr-4 py-3 rounded-sm text-sm"
                  />
                </div>
                {errors.email && <p className="text-neon-red text-xs mt-1 font-mono">{errors.email}</p>}
              </div>

              {/* Plan */}
              <div>
                <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Membership Plan</label>
                <select
                  value={form.plan}
                  onChange={handleChange('plan')}
                  className="neon-input w-full px-4 py-3 rounded-sm text-sm appearance-none"
                >
                  <option value="">Select a plan...</option>
                  {plans.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                {errors.plan && <p className="text-neon-red text-xs mt-1 font-mono">{errors.plan}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-neon-red w-full py-4 rounded-sm text-xl flex items-center justify-center gap-3 disabled:opacity-60 mt-2"
              >
                {loading ? (
                  <><Loader className="w-5 h-5 animate-spin" /> Processing...</>
                ) : (
                  'Enroll Now — Free First Day!'
                )}
              </button>

              <p className="text-center font-mono text-gray-600 text-xs tracking-wider">
                By enrolling, you agree to our terms. No spam, ever.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
