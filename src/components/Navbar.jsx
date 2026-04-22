import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const links = [
  { label: 'Home',     href: '#hero' },
  { label: 'Plans',    href: '#plans' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Reviews',  href: '#testimonials' },
  { label: 'Contact',  href: '#contact' },
]

const LONG_PRESS_MS = 2000 // 2 seconds hold

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [holdProgress, setProgress] = useState(0)  // 0–100
  const [holding, setHolding]       = useState(false)

  const holdTimer   = useRef(null)
  const progressRaf = useRef(null)
  const holdStart   = useRef(null)
  const navigate    = useNavigate()

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Smooth scroll helper — uses lenis if available, falls back to native
  const scrollTo = useCallback((href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  // ── Long-press handlers ───────────────────────────────────────────────
  const startHold = useCallback(() => {
    setHolding(true)
    holdStart.current = performance.now()

    const tick = () => {
      const elapsed = performance.now() - holdStart.current
      const pct = Math.min(100, (elapsed / LONG_PRESS_MS) * 100)
      setProgress(pct)
      if (pct < 100) {
        progressRaf.current = requestAnimationFrame(tick)
      } else {
        // Navigate to admin
        setHolding(false)
        setProgress(0)
        navigate('/admin/login')
      }
    }
    progressRaf.current = requestAnimationFrame(tick)
  }, [navigate])

  const cancelHold = useCallback(() => {
    cancelAnimationFrame(progressRaf.current)
    clearTimeout(holdTimer.current)
    setHolding(false)
    setProgress(0)
  }, [])

  // Cleanup on unmount
  useEffect(() => () => {
    cancelAnimationFrame(progressRaf.current)
    clearTimeout(holdTimer.current)
  }, [])

  // Circumference for the SVG ring
  const R   = 16
  const C   = 2 * Math.PI * R
  const dash = C - (holdProgress / 100) * C

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-dark/95 backdrop-blur-md border-b border-dark-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* ── Logo with long-press secret ─────────────────────────── */}
            <motion.div
              className="flex items-center gap-2 cursor-pointer select-none relative"
              onClick={() => !holding && scrollTo('#hero')}
              onMouseDown={startHold}
              onMouseUp={cancelHold}
              onMouseLeave={cancelHold}
              onTouchStart={startHold}
              onTouchEnd={cancelHold}
              onTouchCancel={cancelHold}
              whileHover={{ scale: 1.03 }}
              title="Long press for admin"
            >
              {/* Progress ring SVG — only visible while holding */}
              <AnimatePresence>
                {holding && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute -inset-2 pointer-events-none"
                  >
                    <svg width="52" height="52" viewBox="0 0 52 52" className="absolute -top-2 -left-2">
                      <circle
                        cx="26" cy="26" r={R}
                        fill="none"
                        stroke="rgba(255,0,51,0.15)"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx="26" cy="26" r={R}
                        fill="none"
                        stroke="#FF0033"
                        strokeWidth="2.5"
                        strokeDasharray={C}
                        strokeDashoffset={dash}
                        strokeLinecap="round"
                        transform="rotate(-90 26 26)"
                        style={{ transition: 'stroke-dashoffset 0.05s linear', filter: 'drop-shadow(0 0 4px #FF0033)' }}
                      />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Logo icon */}
              <div
                className="w-8 h-8 bg-neon-red rounded flex items-center justify-center transition-all duration-200"
                style={holding ? { boxShadow: '0 0 16px rgba(255,0,51,0.8)' } : {}}
              >
                <Zap className="w-5 h-5 text-white" fill="white" />
              </div>

              {/* Logo text */}
              <div>
                <div className="font-display text-white text-xl leading-none tracking-widest">AVENGERS</div>
                <div className="font-mono text-neon-red text-[9px] tracking-[4px] leading-none">FITNESS CENTER</div>
              </div>
            </motion.div>

            {/* ── Desktop nav links ────────────────────────────────────── */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-gray-400 hover:text-neon-red font-body font-semibold text-sm tracking-widest uppercase transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-red transition-all duration-300 group-hover:w-full" />
                </motion.button>
              ))}
            </div>

            {/* ── Join Now + mobile toggle ─────────────────────────────── */}
            <div className="flex items-center gap-3">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                onClick={() => scrollTo('#join')}
                className="hidden sm:block btn-neon-red px-5 py-2 text-sm rounded"
              >
                Join Now
              </motion.button>
              <button
                className="md:hidden text-white p-2"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <AnimatePresence mode="wait">
                  {menuOpen
                    ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X className="w-6 h-6" /></motion.div>
                    : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu className="w-6 h-6" /></motion.div>
                  }
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile slide menu ────────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 w-72 z-40 bg-dark-card border-l border-dark-border pt-20 px-6 md:hidden"
          >
            {/* Red top accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(to right, #FF0033, transparent)' }}
            />

            <div className="space-y-0">
              {links.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  onClick={() => scrollTo(link.href)}
                  className="mobile-nav-link w-full text-left"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-6"
              >
                <button
                  onClick={() => scrollTo('#join')}
                  className="btn-neon-red w-full py-3 rounded text-center block"
                >
                  Join Now
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 bg-black/70 md:hidden backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  )
}
