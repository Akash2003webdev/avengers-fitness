import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, MessageCircle, Send, Loader } from 'lucide-react'
import { addEnquiry } from '../lib/supabase'

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name required'
    if (!form.phone.trim()) e.phone = 'Phone required'
    if (!form.message.trim()) e.message = 'Message required'
    return e
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await addEnquiry(form)
      setSent(true)
      setForm({ name: '', phone: '', message: '' })
    } catch (e) {
      alert('Failed to send. Please try calling us directly.')
    }
    setLoading(false)
  }

  const info = [
    { icon: MapPin, label: 'Location', value: 'Avengers Fitness Center\nSattur, Tamil Nadu 626203', color: '#FF0033' },
    { icon: Phone, label: 'Phone', value: '+91 98765 43210\n+91 91234 56789', color: '#00D4FF' },
    { icon: Clock, label: 'Hours', value: 'Mon–Sat: 5AM – 10PM\nSunday: 6AM – 8PM', color: '#00FF88' },
  ]

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-neon-red text-sm tracking-[4px] uppercase mb-3">Get In Touch</div>
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-wider section-title center">
            CONTACT <span className="neon-text-red">US</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Info */}
          <div className="space-y-6">
            {info.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 border border-dark-border bg-dark-card p-5 rounded-sm"
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                  style={{ background: item.color + '15', border: `1px solid ${item.color}30` }}
                >
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
                <div>
                  <div className="font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">{item.label}</div>
                  <div className="font-body text-gray-200 text-sm whitespace-pre-line">{item.value}</div>
                </div>
              </motion.div>
            ))}

            {/* WhatsApp CTA */}
            <motion.a
              href={`https://wa.me/${WHATSAPP}?text=Hi!%20I%20have%20an%20enquiry%20about%20Avengers%20Fitness%20Center.`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 border border-green-500/30 bg-green-500/5 p-5 rounded-sm hover:bg-green-500/10 transition-colors group"
            >
              <div className="w-10 h-10 rounded-sm bg-green-500/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">WhatsApp</div>
                <div className="font-body text-green-400 text-sm group-hover:text-green-300 transition-colors">
                  Chat with us instantly →
                </div>
              </div>
            </motion.a>

            {/* Map embed placeholder */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="border border-dark-border rounded-sm overflow-hidden h-40 relative"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31680.22734!2d77.9165!3d9.3676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cf8b2e3c!2sSattur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                title="Avengers Fitness Location"
              />
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {sent ? (
              <div className="border border-green-500/30 bg-green-500/5 rounded-sm p-10 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="font-display text-white text-2xl tracking-wider mb-2">MESSAGE SENT!</h3>
                <p className="font-body text-gray-400">We'll get back to you within 2 hours during working hours.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 font-mono text-xs text-gray-500 hover:text-neon-red tracking-widest uppercase transition-colors"
                >
                  Send Another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-dark-border bg-dark-card rounded-sm p-8 space-y-5 h-full">
                <h3 className="font-display text-white text-2xl tracking-wider">SEND ENQUIRY</h3>

                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Your Name</label>
                  <input
                    value={form.name}
                    onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: '' })) }}
                    placeholder="Full Name"
                    className="neon-input w-full px-4 py-3 rounded-sm text-sm"
                  />
                  {errors.name && <p className="text-neon-red text-xs mt-1 font-mono">{errors.name}</p>}
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Phone Number</label>
                  <input
                    value={form.phone}
                    onChange={e => { setForm(f => ({ ...f, phone: e.target.value })); setErrors(er => ({ ...er, phone: '' })) }}
                    placeholder="9876543210"
                    className="neon-input w-full px-4 py-3 rounded-sm text-sm"
                  />
                  {errors.phone && <p className="text-neon-red text-xs mt-1 font-mono">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: '' })) }}
                    placeholder="I'd like to know more about..."
                    rows={5}
                    className="neon-input w-full px-4 py-3 rounded-sm text-sm resize-none"
                  />
                  {errors.message && <p className="text-neon-red text-xs mt-1 font-mono">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-neon-red w-full py-3 rounded-sm text-lg flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? <><Loader className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
