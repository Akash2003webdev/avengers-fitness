import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder_key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ─── Auth helpers ─────────────────────────────────────────────────────────────
export const signIn = (email, password) =>
  supabase.auth.signInWithPassword({ email, password })

export const signOut = () => supabase.auth.signOut()

export const getSession = () => supabase.auth.getSession()

// ─── Members ──────────────────────────────────────────────────────────────────
export const addMember = (data) =>
  supabase.from('members').insert([data]).select()

export const getMembers = () =>
  supabase.from('members').select('*').order('created_at', { ascending: false })

export const deleteMember = (id) =>
  supabase.from('members').delete().eq('id', id)

// ─── Plans ────────────────────────────────────────────────────────────────────
export const getPlans = () =>
  supabase.from('plans').select('*').order('price', { ascending: true })

export const addPlan = (data) =>
  supabase.from('plans').insert([data]).select()

export const updatePlan = (id, data) =>
  supabase.from('plans').update(data).eq('id', id).select()

export const deletePlan = (id) =>
  supabase.from('plans').delete().eq('id', id)

// ─── Trainers ─────────────────────────────────────────────────────────────────
export const getTrainers = () =>
  supabase.from('trainers').select('*').order('created_at', { ascending: true })

export const addTrainer = (data) =>
  supabase.from('trainers').insert([data]).select()

export const updateTrainer = (id, data) =>
  supabase.from('trainers').update(data).eq('id', id).select()

export const deleteTrainer = (id) =>
  supabase.from('trainers').delete().eq('id', id)

// ─── Gallery ──────────────────────────────────────────────────────────────────
export const getGallery = () =>
  supabase.from('gallery').select('*').order('created_at', { ascending: false })

export const addGalleryImage = (data) =>
  supabase.from('gallery').insert([data]).select()

export const deleteGalleryImage = (id) =>
  supabase.from('gallery').delete().eq('id', id)

export const uploadGalleryImage = async (file) => {
  const fileName = `gallery/${Date.now()}-${file.name}`
  const { data, error } = await supabase.storage
    .from('fitness-images')
    .upload(fileName, file, { cacheControl: '3600', upsert: false })
  if (error) throw error
  const { data: urlData } = supabase.storage
    .from('fitness-images')
    .getPublicUrl(fileName)
  return urlData.publicUrl
}

export const uploadTrainerImage = async (file) => {
  const fileName = `trainers/${Date.now()}-${file.name}`
  const { data, error } = await supabase.storage
    .from('fitness-images')
    .upload(fileName, file, { cacheControl: '3600', upsert: false })
  if (error) throw error
  const { data: urlData } = supabase.storage
    .from('fitness-images')
    .getPublicUrl(fileName)
  return urlData.publicUrl
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const getTestimonials = () =>
  supabase.from('testimonials').select('*').order('created_at', { ascending: false })

export const addTestimonial = (data) =>
  supabase.from('testimonials').insert([data]).select()

export const updateTestimonial = (id, data) =>
  supabase.from('testimonials').update(data).eq('id', id).select()

export const deleteTestimonial = (id) =>
  supabase.from('testimonials').delete().eq('id', id)

// ─── Enquiries ────────────────────────────────────────────────────────────────
export const addEnquiry = (data) =>
  supabase.from('enquiries').insert([data]).select()

export const getEnquiries = () =>
  supabase.from('enquiries').select('*').order('created_at', { ascending: false })

export const deleteEnquiry = (id) =>
  supabase.from('enquiries').delete().eq('id', id)
