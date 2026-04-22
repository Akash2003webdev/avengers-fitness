import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { getGallery } from '../lib/supabase'

const FALLBACK_GALLERY = [
  { id: 1, image_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80', caption: 'Main Training Floor' },
  { id: 2, image_url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80', caption: 'Cardio Zone' },
  { id: 3, image_url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80', caption: 'Weight Room' },
  { id: 4, image_url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80', caption: 'CrossFit Area' },
  { id: 5, image_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', caption: 'Yoga Studio' },
  { id: 6, image_url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80', caption: 'PT Sessions' },
]

export default function Gallery() {
  const [images, setImages] = useState(FALLBACK_GALLERY)
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    getGallery().then(({ data }) => {
      if (data && data.length > 0) setImages(data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-dark to-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-red/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-neon-red text-sm tracking-[4px] uppercase mb-3">Our Facility</div>
          <h2 className="font-display text-white text-5xl md:text-7xl tracking-wider section-title center">
            THE <span className="neon-text-red">BATTLEGROUND</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="loader" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {images.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`relative group cursor-pointer overflow-hidden rounded-sm ${
                  i === 0 || i === 3 ? 'md:col-span-1 row-span-1' : ''
                }`}
                style={{ aspectRatio: i % 5 === 0 ? '4/3' : '1/1' }}
                onClick={() => setSelected(img)}
              >
                <img
                  src={img.image_url}
                  alt={img.caption || `Gym photo ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                {img.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-mono text-white text-xs tracking-wider">{img.caption}</p>
                  </div>
                )}
                {/* Red corner accent */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-neon-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-neon-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] rounded-sm overflow-hidden border border-neon-red/30"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selected.image_url}
                alt={selected.caption}
                className="max-w-full max-h-[85vh] object-contain"
              />
              {selected.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  <p className="font-mono text-white text-sm tracking-wider">{selected.caption}</p>
                </div>
              )}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-white bg-black/50 hover:bg-neon-red rounded-full p-2 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
