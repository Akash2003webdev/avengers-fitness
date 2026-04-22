import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Zap, LogOut, Users, CreditCard, UserCheck, Image, MessageSquare,
  Plus, Trash2, Edit3, Save, X, Loader, Mail, ChevronDown, Upload, Star
} from 'lucide-react'
import {
  signOut, getMembers, deleteMember,
  getPlans, addPlan, updatePlan, deletePlan,
  getTrainers, addTrainer, updateTrainer, deleteTrainer, uploadTrainerImage,
  getGallery, addGalleryImage, deleteGalleryImage, uploadGalleryImage,
  getTestimonials, addTestimonial, updateTestimonial, deleteTestimonial,
  getEnquiries, deleteEnquiry
} from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const TABS = [
  { id: 'members', label: 'Members', icon: Users },
  { id: 'plans', label: 'Plans', icon: CreditCard },
  { id: 'trainers', label: 'Trainers', icon: UserCheck },
  { id: 'gallery', label: 'Gallery', icon: Image },
  { id: 'testimonials', label: 'Reviews', icon: Star },
  { id: 'enquiries', label: 'Enquiries', icon: Mail },
]

function Confirm({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-dark-card border border-neon-red/30 rounded-sm p-6 max-w-sm w-full"
      >
        <p className="font-body text-gray-200 mb-6 text-center">{message}</p>
        <div className="flex gap-3">
          <button onClick={onConfirm} className="flex-1 btn-neon-red py-2 rounded-sm text-sm">Delete</button>
          <button onClick={onCancel} className="flex-1 btn-outline-red py-2 rounded-sm text-sm">Cancel</button>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Members Tab ────────────────────────────────────────────────────────────
function MembersTab() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [confirm, setConfirm] = useState(null)

  const load = () => {
    setLoading(true)
    getMembers().then(({ data }) => { setMembers(data || []); setLoading(false) })
  }
  useEffect(load, [])

  const handleDelete = async (id) => {
    await deleteMember(id)
    setConfirm(null)
    load()
  }

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="font-mono text-gray-400 text-sm">{members.length} members total</div>
      </div>
      <div className="overflow-x-auto rounded-sm border border-dark-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-dark-border bg-black/50">
              {['Name','Phone','Email','Plan','Joined'].map(h => (
                <th key={h} className="px-4 py-3 text-left font-mono text-xs text-gray-500 tracking-widest uppercase">{h}</th>
              ))}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {members.map((m, i) => (
              <tr key={m.id} className={`border-b border-dark-border/50 hover:bg-neon-red/5 transition-colors ${i % 2 === 0 ? '' : 'bg-white/[0.01]'}`}>
                <td className="px-4 py-3 font-body text-gray-200">{m.name}</td>
                <td className="px-4 py-3 font-mono text-gray-400 text-xs">{m.phone}</td>
                <td className="px-4 py-3 font-body text-gray-400 text-xs">{m.email}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-sm bg-neon-red/10 text-neon-red font-mono text-xs">{m.plan}</span>
                </td>
                <td className="px-4 py-3 font-mono text-gray-600 text-xs">
                  {new Date(m.created_at).toLocaleDateString('en-IN')}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => setConfirm(m.id)} className="text-gray-600 hover:text-neon-red transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {members.length === 0 && (
          <div className="text-center py-12 font-mono text-gray-600 text-sm">No members yet</div>
        )}
      </div>
      {confirm && <Confirm message="Delete this member?" onConfirm={() => handleDelete(confirm)} onCancel={() => setConfirm(null)} />}
    </div>
  )
}

// ─── Plans Tab ──────────────────────────────────────────────────────────────
function PlansTab() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', price: '', features: '', badge: '' })
  const [saving, setSaving] = useState(false)
  const [confirm, setConfirm] = useState(null)

  const load = () => { setLoading(true); getPlans().then(({ data }) => { setPlans(data || []); setLoading(false) }) }
  useEffect(load, [])

  const openAdd = () => { setEditing('new'); setForm({ name: '', price: '', features: '', badge: '' }) }
  const openEdit = (p) => {
    setEditing(p.id)
    setForm({ name: p.name, price: p.price, features: Array.isArray(p.features) ? p.features.join(', ') : (p.features || ''), badge: p.badge || '' })
  }

  const save = async () => {
    setSaving(true)
    const data = { ...form, price: Number(form.price), features: form.features.split(',').map(f => f.trim()).filter(Boolean) }
    if (editing === 'new') await addPlan(data)
    else await updatePlan(editing, data)
    setSaving(false); setEditing(null); load()
  }

  const remove = async (id) => { await deletePlan(id); setConfirm(null); load() }

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={openAdd} className="btn-neon-red px-4 py-2 rounded-sm text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Plan
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map(p => (
          <div key={p.id} className="border border-dark-border bg-dark-card rounded-sm p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="font-display text-white text-xl tracking-wider">{p.name}</div>
                <div className="font-mono text-neon-red text-lg">₹{p.price?.toLocaleString()}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(p)} className="text-gray-600 hover:text-neon-blue"><Edit3 className="w-4 h-4" /></button>
                <button onClick={() => setConfirm(p.id)} className="text-gray-600 hover:text-neon-red"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <ul className="space-y-1 mt-3">
              {(Array.isArray(p.features) ? p.features : (p.features || '').split(',')).map((f, i) => (
                <li key={i} className="font-body text-gray-500 text-xs">• {f.trim()}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-card border border-dark-border rounded-sm p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-white text-xl tracking-wider">{editing === 'new' ? 'ADD PLAN' : 'EDIT PLAN'}</h3>
                <button onClick={() => setEditing(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                {[['Plan Name', 'name', 'Monthly'], ['Price (₹)', 'price', '999'], ['Badge (optional)', 'badge', 'Popular']].map(([l, k, ph]) => (
                  <div key={k}>
                    <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">{l}</label>
                    <input value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={ph} className="neon-input w-full px-3 py-2 rounded-sm text-sm" />
                  </div>
                ))}
                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">Features (comma-separated)</label>
                  <textarea value={form.features} onChange={e => setForm(f => ({ ...f, features: e.target.value }))} placeholder="Gym Access, Locker, Cardio" rows={3} className="neon-input w-full px-3 py-2 rounded-sm text-sm resize-none" />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={save} disabled={saving} className="flex-1 btn-neon-red py-2 rounded-sm text-sm flex items-center justify-center gap-2">
                  {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                </button>
                <button onClick={() => setEditing(null)} className="flex-1 btn-outline-red py-2 rounded-sm text-sm">Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {confirm && <Confirm message="Delete this plan?" onConfirm={() => remove(confirm)} onCancel={() => setConfirm(null)} />}
    </div>
  )
}

// ─── Trainers Tab ────────────────────────────────────────────────────────────
function TrainersTab() {
  const [trainers, setTrainers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', specialization: '', experience: '', image_url: '' })
  const [saving, setSaving] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  const load = () => { setLoading(true); getTrainers().then(({ data }) => { setTrainers(data || []); setLoading(false) }) }
  useEffect(load, [])

  const openAdd = () => { setEditing('new'); setForm({ name: '', specialization: '', experience: '', image_url: '' }) }
  const openEdit = (t) => { setEditing(t.id); setForm({ name: t.name, specialization: t.specialization, experience: t.experience || '', image_url: t.image_url || '' }) }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]; if (!file) return
    setUploading(true)
    try { const url = await uploadTrainerImage(file); setForm(f => ({ ...f, image_url: url })) }
    catch { alert('Upload failed') }
    setUploading(false)
  }

  const save = async () => {
    setSaving(true)
    if (editing === 'new') await addTrainer(form)
    else await updateTrainer(editing, form)
    setSaving(false); setEditing(null); load()
  }

  const remove = async (id) => { await deleteTrainer(id); setConfirm(null); load() }

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={openAdd} className="btn-neon-red px-4 py-2 rounded-sm text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Trainer
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trainers.map(t => (
          <div key={t.id} className="border border-dark-border bg-dark-card rounded-sm p-4 text-center">
            {t.image_url
              ? <img src={t.image_url} alt={t.name} className="w-16 h-16 rounded-full mx-auto object-cover mb-2" />
              : <div className="w-16 h-16 rounded-full bg-neon-red/20 flex items-center justify-center mx-auto mb-2 font-display text-neon-red text-xl">{t.name?.charAt(0)}</div>
            }
            <div className="font-display text-white tracking-wider text-sm">{t.name}</div>
            <div className="font-mono text-neon-red text-xs mt-0.5">{t.specialization}</div>
            <div className="flex justify-center gap-3 mt-3">
              <button onClick={() => openEdit(t)} className="text-gray-600 hover:text-neon-blue"><Edit3 className="w-3.5 h-3.5" /></button>
              <button onClick={() => setConfirm(t.id)} className="text-gray-600 hover:text-neon-red"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-card border border-dark-border rounded-sm p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-white text-xl tracking-wider">{editing === 'new' ? 'ADD TRAINER' : 'EDIT TRAINER'}</h3>
                <button onClick={() => setEditing(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                {[['Name', 'name', 'Trainer Name'], ['Specialization', 'specialization', 'e.g. Strength'], ['Experience', 'experience', 'e.g. 5 Years']].map(([l, k, ph]) => (
                  <div key={k}>
                    <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">{l}</label>
                    <input value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={ph} className="neon-input w-full px-3 py-2 rounded-sm text-sm" />
                  </div>
                ))}
                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">Profile Image</label>
                  <div className="flex gap-2">
                    <input value={form.image_url} onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))} placeholder="https://... or upload below" className="neon-input flex-1 px-3 py-2 rounded-sm text-sm" />
                    <input type="file" ref={fileRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                    <button onClick={() => fileRef.current?.click()} disabled={uploading} className="btn-outline-red px-3 py-2 rounded-sm text-xs flex items-center gap-1">
                      {uploading ? <Loader className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={save} disabled={saving} className="flex-1 btn-neon-red py-2 rounded-sm text-sm flex items-center justify-center gap-2">
                  {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                </button>
                <button onClick={() => setEditing(null)} className="flex-1 btn-outline-red py-2 rounded-sm text-sm">Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {confirm && <Confirm message="Delete this trainer?" onConfirm={() => remove(confirm)} onCancel={() => setConfirm(null)} />}
    </div>
  )
}

// ─── Gallery Tab ─────────────────────────────────────────────────────────────
function GalleryTab() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [confirm, setConfirm] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [urlInput, setUrlInput] = useState('')
  const [caption, setCaption] = useState('')
  const fileRef = useRef()

  const load = () => { setLoading(true); getGallery().then(({ data }) => { setImages(data || []); setLoading(false) }) }
  useEffect(load, [])

  const handleUpload = async (e) => {
    const file = e.target.files[0]; if (!file) return
    setUploading(true)
    try { const url = await uploadGalleryImage(file); await addGalleryImage({ image_url: url, caption }); load(); setCaption('') }
    catch { alert('Upload failed') }
    setUploading(false)
  }

  const handleAddUrl = async () => {
    if (!urlInput.trim()) return
    await addGalleryImage({ image_url: urlInput, caption }); setUrlInput(''); setCaption(''); load()
  }

  const remove = async (id) => { await deleteGalleryImage(id); setConfirm(null); load() }

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>

  return (
    <div>
      {/* Upload controls */}
      <div className="border border-dark-border bg-dark-card rounded-sm p-4 mb-6">
        <div className="font-mono text-xs text-gray-500 tracking-widest uppercase mb-3">Add Image</div>
        <div className="flex gap-2 flex-wrap">
          <input value={caption} onChange={e => setCaption(e.target.value)} placeholder="Caption (optional)" className="neon-input px-3 py-2 rounded-sm text-sm flex-1 min-w-32" />
          <input value={urlInput} onChange={e => setUrlInput(e.target.value)} placeholder="Paste image URL..." className="neon-input px-3 py-2 rounded-sm text-sm flex-1 min-w-48" />
          <button onClick={handleAddUrl} className="btn-outline-red px-4 py-2 rounded-sm text-sm flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Add URL
          </button>
          <input type="file" ref={fileRef} onChange={handleUpload} accept="image/*" className="hidden" />
          <button onClick={() => fileRef.current?.click()} disabled={uploading} className="btn-neon-red px-4 py-2 rounded-sm text-sm flex items-center gap-1">
            {uploading ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />} Upload
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
        {images.map(img => (
          <div key={img.id} className="relative group rounded-sm overflow-hidden border border-dark-border" style={{ aspectRatio: '1' }}>
            <img src={img.image_url} alt={img.caption} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-200 flex items-center justify-center">
              <button onClick={() => setConfirm(img.id)} className="opacity-0 group-hover:opacity-100 text-white bg-neon-red/80 rounded-full p-1.5 transition-opacity">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {confirm && <Confirm message="Delete this image?" onConfirm={() => remove(confirm)} onCancel={() => setConfirm(null)} />}
    </div>
  )
}

// ─── Testimonials Tab ────────────────────────────────────────────────────────
function TestimonialsTab() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', rating: 5, review: '', duration: '' })
  const [saving, setSaving] = useState(false)
  const [confirm, setConfirm] = useState(null)

  const load = () => { setLoading(true); getTestimonials().then(({ data }) => { setReviews(data || []); setLoading(false) }) }
  useEffect(load, [])

  const openAdd = () => { setEditing('new'); setForm({ name: '', rating: 5, review: '', duration: '' }) }
  const openEdit = (r) => { setEditing(r.id); setForm({ name: r.name, rating: r.rating, review: r.review, duration: r.duration || '' }) }

  const save = async () => {
    setSaving(true)
    if (editing === 'new') await addTestimonial({ ...form, rating: Number(form.rating) })
    else await updateTestimonial(editing, { ...form, rating: Number(form.rating) })
    setSaving(false); setEditing(null); load()
  }

  const remove = async (id) => { await deleteTestimonial(id); setConfirm(null); load() }

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={openAdd} className="btn-neon-red px-4 py-2 rounded-sm text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>
      <div className="space-y-3">
        {reviews.map(r => (
          <div key={r.id} className="border border-dark-border bg-dark-card rounded-sm p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-neon-red/20 flex items-center justify-center font-display text-neon-red flex-shrink-0">{r.name?.charAt(0)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display text-white tracking-wider">{r.name}</span>
                <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'}`} />)}</div>
              </div>
              <p className="font-body text-gray-400 text-sm">{r.review}</p>
              {r.duration && <p className="font-mono text-gray-600 text-xs mt-1">{r.duration}</p>}
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => openEdit(r)} className="text-gray-600 hover:text-neon-blue"><Edit3 className="w-4 h-4" /></button>
              <button onClick={() => setConfirm(r.id)} className="text-gray-600 hover:text-neon-red"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-card border border-dark-border rounded-sm p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-white text-xl tracking-wider">{editing === 'new' ? 'ADD REVIEW' : 'EDIT REVIEW'}</h3>
                <button onClick={() => setEditing(null)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">Name</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Member Name" className="neon-input w-full px-3 py-2 rounded-sm text-sm" />
                </div>
                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">Rating</label>
                  <select value={form.rating} onChange={e => setForm(f => ({ ...f, rating: e.target.value }))} className="neon-input w-full px-3 py-2 rounded-sm text-sm">
                    {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">Review</label>
                  <textarea value={form.review} onChange={e => setForm(f => ({ ...f, review: e.target.value }))} placeholder="Write review..." rows={4} className="neon-input w-full px-3 py-2 rounded-sm text-sm resize-none" />
                </div>
                <div>
                  <label className="block font-mono text-xs text-gray-500 tracking-widest uppercase mb-1">Duration (optional)</label>
                  <input value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} placeholder="e.g. 6 months member" className="neon-input w-full px-3 py-2 rounded-sm text-sm" />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={save} disabled={saving} className="flex-1 btn-neon-red py-2 rounded-sm text-sm flex items-center justify-center gap-2">
                  {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                </button>
                <button onClick={() => setEditing(null)} className="flex-1 btn-outline-red py-2 rounded-sm text-sm">Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {confirm && <Confirm message="Delete this review?" onConfirm={() => remove(confirm)} onCancel={() => setConfirm(null)} />}
    </div>
  )
}

// ─── Enquiries Tab ────────────────────────────────────────────────────────────
function EnquiriesTab() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [confirm, setConfirm] = useState(null)

  const load = () => { setLoading(true); getEnquiries().then(({ data }) => { setEnquiries(data || []); setLoading(false) }) }
  useEffect(load, [])

  const remove = async (id) => { await deleteEnquiry(id); setConfirm(null); load() }

  if (loading) return <div className="flex justify-center py-20"><div className="loader" /></div>

  return (
    <div className="space-y-3">
      {enquiries.map(e => (
        <div key={e.id} className="border border-dark-border bg-dark-card rounded-sm p-4 flex items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <span className="font-display text-white tracking-wider">{e.name}</span>
              <span className="font-mono text-neon-red text-xs">{e.phone}</span>
              <span className="font-mono text-gray-600 text-xs">{new Date(e.created_at).toLocaleDateString('en-IN')}</span>
            </div>
            <p className="font-body text-gray-400 text-sm">{e.message}</p>
          </div>
          <button onClick={() => setConfirm(e.id)} className="text-gray-600 hover:text-neon-red flex-shrink-0"><Trash2 className="w-4 h-4" /></button>
        </div>
      ))}
      {enquiries.length === 0 && <div className="text-center py-12 font-mono text-gray-600 text-sm">No enquiries yet</div>}
      {confirm && <Confirm message="Delete this enquiry?" onConfirm={() => remove(confirm)} onCancel={() => setConfirm(null)} />}
    </div>
  )
}

// ─── Main Dashboard ──────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('members')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleSignOut = async () => { await signOut(); navigate('/admin/login') }

  const CONTENT = { members: MembersTab, plans: PlansTab, trainers: TrainersTab, gallery: GalleryTab, testimonials: TestimonialsTab, enquiries: EnquiriesTab }
  const ActiveComponent = CONTENT[activeTab]

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 bg-dark-card border-r border-dark-border flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}>
        {/* Logo */}
        <div className="p-5 border-b border-dark-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-neon-red rounded flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" fill="white" />
            </div>
            <div>
              <div className="font-display text-white text-sm tracking-widest">AVENGERS</div>
              <div className="font-mono text-neon-red text-[8px] tracking-[3px]">ADMIN PANEL</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 text-sm font-body font-semibold tracking-wide ${
                activeTab === tab.id
                  ? 'bg-neon-red/10 text-neon-red border border-neon-red/20'
                  : 'text-gray-500 hover:text-gray-200 hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4 flex-shrink-0" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* User & Logout */}
        <div className="p-4 border-t border-dark-border">
          <div className="font-mono text-gray-600 text-xs truncate mb-3">{user?.email}</div>
          <button onClick={handleSignOut} className="w-full flex items-center gap-2 text-gray-500 hover:text-neon-red transition-colors text-sm font-body py-1.5">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-dark-border bg-dark-card/90 backdrop-blur px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-gray-400 hover:text-white">
              <ChevronDown className={`w-5 h-5 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className="font-display text-white text-lg tracking-widest">
              {TABS.find(t => t.id === activeTab)?.label?.toUpperCase()}
            </div>
          </div>
          <a href="/" target="_blank" rel="noopener noreferrer" className="font-mono text-gray-500 hover:text-neon-red text-xs tracking-widest transition-colors">
            View Site →
          </a>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ActiveComponent />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
