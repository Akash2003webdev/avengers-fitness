import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Mail, Lock, Loader, AlertCircle } from 'lucide-react'
import { signIn } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (user) navigate('/admin')
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) { setError('Please fill all fields'); return }
    setLoading(true)
    setError('')
    const { error: err } = await signIn(email, password)
    if (err) {
      setError('Invalid credentials. Please try again.')
      setLoading(false)
    }
    // Navigation handled by AuthContext
  }

  return (
    <div className="min-h-screen bg-dark grid-bg flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-radial from-neon-red/5 via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-neon-red rounded-sm flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-white" fill="white" />
          </div>
          <div className="font-display text-white text-3xl tracking-widest">ADMIN PANEL</div>
          <div className="font-mono text-neon-red text-xs tracking-[4px] mt-1">AVENGERS FITNESS CENTER</div>
        </div>

        {/* Form */}
        <div className="border border-dark-border bg-dark-card rounded-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  placeholder="admin@avengersfitness.in"
                  className="neon-input w-full pl-10 pr-4 py-3 rounded-sm text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  type="password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="••••••••"
                  className="neon-input w-full pl-10 pr-4 py-3 rounded-sm text-sm"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-neon-red text-sm font-mono bg-neon-red/5 border border-neon-red/20 rounded-sm px-3 py-2"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-neon-red w-full py-3 rounded-sm text-lg flex items-center justify-center gap-2 disabled:opacity-60 mt-2"
            >
              {loading ? <><Loader className="w-4 h-4 animate-spin" /> Signing In...</> : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center font-mono text-gray-700 text-xs mt-6 tracking-widest">
          ← <a href="/" className="hover:text-neon-red transition-colors">Back to Website</a>
        </p>
      </motion.div>
    </div>
  )
}
