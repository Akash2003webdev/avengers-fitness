import { motion } from 'framer-motion'
import { Zap, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react'

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'

export default function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-dark-border bg-black">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-neon-red rounded flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" fill="white" />
              </div>
              <div>
                <div className="font-display text-white text-xl tracking-widest">AVENGERS</div>
                <div className="font-mono text-neon-red text-[9px] tracking-[4px]">FITNESS CENTER</div>
              </div>
            </div>
            <p className="font-body text-gray-500 text-sm max-w-xs leading-relaxed">
              Sattur's premier fitness destination. Transform your body, elevate your mind, unleash your inner strength.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Youtube, href: '#', label: 'YouTube' },
                { icon: MessageCircle, href: `https://wa.me/${WHATSAPP}`, label: 'WhatsApp' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-sm border border-dark-border flex items-center justify-center text-gray-600 hover:text-neon-red hover:border-neon-red/50 transition-all duration-200"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="font-mono text-xs text-gray-500 tracking-[3px] uppercase mb-4">Navigate</div>
            <ul className="space-y-3">
              {[
                ['#plans', 'Membership Plans'],
                ['#trainers', 'Our Trainers'],
                ['#gallery', 'Gallery'],
                ['#testimonials', 'Success Stories'],
                ['#bmi', 'BMI Calculator'],
                ['#contact', 'Contact Us'],
              ].map(([href, label]) => (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="font-body text-gray-500 hover:text-neon-red text-sm transition-colors duration-200 tracking-wide"
                  >
                    → {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="font-mono text-xs text-gray-500 tracking-[3px] uppercase mb-4">Contact</div>
            <div className="space-y-3 font-body text-gray-500 text-sm">
              <p className="leading-relaxed">Avengers Fitness Center<br />Sattur, Tamil Nadu 626203</p>
              <p>+91 98765 43210</p>
              <p>info@avengersfitness.in</p>
              <div className="mt-4 pt-4 border-t border-dark-border">
                <div className="font-mono text-xs text-gray-600 tracking-widest uppercase mb-2">Hours</div>
                <p>Mon–Sat: 5AM – 10PM</p>
                <p>Sunday: 6AM – 8PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-gray-700 text-xs tracking-widest">
            © {year} Avengers Fitness Center. All rights reserved.
          </p>
          <p className="font-mono text-gray-700 text-xs">
            Sattur, Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  )
}
