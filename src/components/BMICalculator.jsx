import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity } from 'lucide-react'

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#00D4FF', tip: 'Gain lean muscle with our strength programs!' }
  if (bmi < 25) return { label: 'Normal', color: '#00FF88', tip: 'Maintain your great shape with our fitness plans!' }
  if (bmi < 30) return { label: 'Overweight', color: '#FFB800', tip: 'Our cardio & HIIT programs will help you shed fat!' }
  return { label: 'Obese', color: '#FF0033', tip: 'Start your transformation today — our trainers are ready!' }
}

export default function BMICalculator() {
  const [form, setForm] = useState({ weight: '', height: '', unit: 'metric' })
  const [result, setResult] = useState(null)

  const calculate = () => {
    const w = parseFloat(form.weight)
    const h = parseFloat(form.height)
    if (!w || !h || w <= 0 || h <= 0) return

    let bmi
    if (form.unit === 'metric') {
      bmi = w / ((h / 100) ** 2)
    } else {
      // imperial: weight in lbs, height in inches
      bmi = (703 * w) / (h ** 2)
    }
    setResult(Math.round(bmi * 10) / 10)
  }

  const category = result ? getBMICategory(result) : null
  const barWidth = result ? Math.min(100, Math.max(0, ((result - 10) / 30) * 100)) : 0

  return (
    <section id="bmi" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-black/95 to-dark" />
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="font-mono text-neon-blue text-sm tracking-[4px] uppercase mb-3">Free Tool</div>
          <h2 className="font-display text-white text-5xl md:text-6xl tracking-wider">
            BMI <span className="neon-text-blue">CALCULATOR</span>
          </h2>
          <p className="font-body text-gray-500 mt-3">Know your baseline. Start your journey.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-dark-border bg-dark-card rounded-sm p-8"
        >
          {/* Unit Toggle */}
          <div className="flex rounded-sm overflow-hidden border border-dark-border mb-6">
            {['metric', 'imperial'].map(u => (
              <button
                key={u}
                onClick={() => { setForm(f => ({ ...f, unit: u, weight: '', height: '' })); setResult(null) }}
                className={`flex-1 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-200 ${
                  form.unit === u ? 'bg-neon-blue text-black' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {u === 'metric' ? 'Metric (kg/cm)' : 'Imperial (lbs/in)'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">
                Weight ({form.unit === 'metric' ? 'kg' : 'lbs'})
              </label>
              <input
                type="number"
                value={form.weight}
                onChange={e => { setForm(f => ({ ...f, weight: e.target.value })); setResult(null) }}
                placeholder={form.unit === 'metric' ? '70' : '154'}
                className="neon-input w-full px-4 py-3 rounded-sm text-sm"
                style={{ '--neon-focus': 'var(--neon-blue)' }}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-2">
                Height ({form.unit === 'metric' ? 'cm' : 'in'})
              </label>
              <input
                type="number"
                value={form.height}
                onChange={e => { setForm(f => ({ ...f, height: e.target.value })); setResult(null) }}
                placeholder={form.unit === 'metric' ? '175' : '69'}
                className="neon-input w-full px-4 py-3 rounded-sm text-sm"
              />
            </div>
          </div>

          <button
            onClick={calculate}
            className="btn-neon-blue w-full py-3 rounded-sm text-lg flex items-center justify-center gap-2 mb-6"
          >
            <Activity className="w-5 h-5" />
            Calculate BMI
          </button>

          <AnimatePresence>
            {result && category && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border border-dark-border rounded-sm p-5 bg-black/40"
              >
                <div className="text-center mb-4">
                  <div className="font-mono text-gray-500 text-xs tracking-widest uppercase mb-1">Your BMI</div>
                  <div className="font-display text-6xl" style={{ color: category.color }}>{result}</div>
                  <div className="font-mono text-sm tracking-widest uppercase mt-1" style={{ color: category.color }}>
                    {category.label}
                  </div>
                </div>

                {/* BMI Bar */}
                <div className="relative h-3 bg-gradient-to-r from-neon-blue via-green-500 via-yellow-400 to-neon-red rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ left: '0%' }}
                    animate={{ left: `${barWidth}%` }}
                    className="absolute top-0 w-3 h-3 bg-white rounded-full shadow-lg -translate-x-1/2"
                    style={{ boxShadow: `0 0 8px ${category.color}` }}
                  />
                </div>
                <div className="flex justify-between font-mono text-gray-600 text-[10px] mb-4">
                  <span>Under</span><span>Normal</span><span>Over</span><span>Obese</span>
                </div>

                <div className="border border-dark-border rounded-sm p-3 flex items-start gap-2">
                  <Activity className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: category.color }} />
                  <p className="font-body text-gray-300 text-sm">{category.tip}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
