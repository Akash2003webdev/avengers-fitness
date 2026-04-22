import { motion } from 'framer-motion'
import { MessageCircle, ChevronDown, Zap } from 'lucide-react'

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'

// ─── Replace with your own gym video or image ─────────────────────────────
// VIDEO: set USE_VIDEO=true, place .mp4 in /public → BG_MEDIA_URL='/gym-video.mp4'
// IMAGE: any high-res gym photo URL or local path like '/gym-hero.jpg'
const BG_MEDIA_URL = '/public/14170429_1920_1080_25fps.mp4'
const USE_VIDEO = true
// ──────────────────────────────────────────────────────────────────────────

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=Hi%20Avengers%20Fitness%20Center!%20I%27d%20like%20to%20know%20more%20about%20your%20membership%20plans.`

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── BACKGROUND MEDIA (full bleed behind everything) ───────────── */}
      <div className="absolute inset-0 z-0">
        {USE_VIDEO ? (
          <video
            autoPlay muted loop playsInline
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.30) saturate(0.75)' }}
          >
            <source src={BG_MEDIA_URL} type="video/mp4" />
          </video>
        ) : (
          <img
            src={BG_MEDIA_URL}
            alt="Gym background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.28) saturate(0.7)' }}
          />
        )}

        {/* Left-heavy dark overlay so left-side text stays readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.82) 38%, rgba(0,0,0,0.30) 68%, rgba(0,0,0,0.50) 100%)',
          }}
        />

        {/* Bottom fade to page body */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: 'linear-gradient(to bottom, transparent, #080808)' }}
        />

        {/* Subtle red warmth on left */}
        <div
          className="absolute inset-y-0 left-0 w-2/3 pointer-events-none"
          style={{ background: 'linear-gradient(to right, rgba(255,0,51,0.07), transparent)' }}
        />
      </div>

      {/* ── SCAN LINE ANIMATION ───────────────────────────────────────── */}
      <div className="scan-line z-10" />

      {/* ── LEFT NEON BORDER ACCENT ───────────────────────────────────── */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
        className="absolute left-0 top-0 bottom-0 w-[3px] z-10 origin-top"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, #FF0033 15%, #FF0033 85%, transparent 100%)',
          boxShadow: '0 0 12px rgba(255,0,51,0.6)',
        }}
      />

      {/* ── MAIN CONTENT — LEFT ALIGNED ───────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 sm:px-12 lg:px-20 pt-28 pb-24">
        <div className="max-w-xl lg:max-w-2xl">

          {/* Top badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 border border-neon-red/40 bg-neon-red/10 rounded-sm"
          >
            <Zap className="w-3.5 h-3.5 text-neon-red" fill="currentColor" />
            <span className="font-mono text-neon-red text-[11px] tracking-[3px] uppercase">
              Sattur's #1 Fitness Center
            </span>
          </motion.div>

          {/* Big headline */}
          <motion.h1
            className="font-display leading-none"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-white text-[clamp(54px,9vw,126px)] tracking-wider">
              UNLEASH
            </span>
            <span className="block text-white/90 text-[clamp(36px,6vw,82px)] tracking-widest">
              YOUR{' '}
              <span
                className="neon-text-red"
                style={{ textShadow: '0 0 30px rgba(255,0,51,0.8), 0 0 70px rgba(255,0,51,0.4)' }}
              >
                INNER
              </span>
            </span>
            <span
              className="block neon-text-red text-[clamp(54px,9vw,126px)] tracking-wider"
              style={{ textShadow: '0 0 45px rgba(255,0,51,0.9), 0 0 90px rgba(255,0,51,0.4)' }}
            >
              STRENGTH
            </span>
          </motion.h1>

          {/* Red rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="origin-left my-7 h-[2px] w-44"
            style={{
              background: 'linear-gradient(to right, #FF0033 60%, transparent)',
              boxShadow: '0 0 8px rgba(255,0,51,0.5)',
            }}
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="font-body text-gray-300 text-base md:text-lg tracking-wide mb-10 leading-relaxed"
          >
            World-class equipment &nbsp;•&nbsp; Expert trainers &nbsp;•&nbsp; Flexible plans
            <br />
            <span className="font-mono text-gray-500 text-xs tracking-[3px]">
              SATTUR, TAMIL NADU
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('#join')}
              className="btn-neon-red px-10 py-4 text-lg rounded-sm"
            >
              Join Now — Free Trial
            </motion.button>
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 btn-outline-red px-8 py-4 text-lg rounded-sm"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="mt-14 flex gap-10 md:gap-14 flex-wrap"
          >
            {[
              { value: '500+',  label: 'Members' },
              { value: '10+',   label: 'Trainers' },
              { value: '5 Yrs', label: 'Experience' },
              { value: '100%',  label: 'Results' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl md:text-4xl neon-text-red leading-none">
                  {stat.value}
                </div>
                <div className="font-mono text-gray-500 text-[10px] tracking-[3px] uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── SCROLL CUE ────────────────────────────────────────────────── */}
      <motion.button
        onClick={() => scrollTo('#plans')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-gray-500 hover:text-neon-red transition-colors group"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="font-mono text-[9px] tracking-[4px] uppercase opacity-50 group-hover:opacity-100 transition-opacity">
          Scroll
        </span>
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  )
}
