# 🏋️ Avengers Fitness Center — Full Stack Website

**Sattur, Tamil Nadu** | React + Vite + Tailwind CSS + Framer Motion + Supabase

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase
1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste the contents of `supabase-schema.sql` → **Run**
3. This creates all 6 tables + RLS policies + storage bucket + seed data

### 3. Configure Environment Variables
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_WHATSAPP_NUMBER=919876543210
```
> Find these in Supabase → Settings → API

### 4. Create Admin User
In Supabase → **Authentication** → **Users** → **Add User**
- Email: `admin@avengersfitness.in`
- Password: (your secure password)

### 5. Run Development Server
```bash
npm run dev
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navbar with mobile menu
│   ├── Hero.jsx            # Fullscreen hero with CTA
│   ├── StatsCounter.jsx    # Animated counters
│   ├── Plans.jsx           # Membership plans (Supabase)
│   ├── JoinForm.jsx        # Join form → Supabase + WhatsApp
│   ├── Trainers.jsx        # Trainer cards (Supabase)
│   ├── Gallery.jsx         # Photo grid + modal (Supabase)
│   ├── Testimonials.jsx    # Reviews carousel (Supabase)
│   ├── BMICalculator.jsx   # BMI tool (metric + imperial)
│   ├── Contact.jsx         # Enquiry form → Supabase
│   ├── Footer.jsx          # Footer with links
│   └── WhatsAppButton.jsx  # Floating WhatsApp button
├── pages/
│   ├── Home.jsx            # Public website
│   ├── AdminLogin.jsx      # Admin login (Supabase Auth)
│   └── AdminDashboard.jsx  # Full CRUD admin panel
├── context/
│   └── AuthContext.jsx     # Auth state management
└── lib/
    └── supabase.js         # All Supabase queries
```

---

## 🗄️ Database Tables

| Table | Description |
|-------|-------------|
| `members` | Join form submissions |
| `plans` | Membership plans (editable via admin) |
| `trainers` | Trainer profiles + image URLs |
| `gallery` | Gym photos |
| `testimonials` | Member reviews |
| `enquiries` | Contact form messages |

---

## 🔐 Admin Panel

**URL:** `/admin`  
**Login:** `/admin/login`

Features:
- ✅ View all members
- ✅ Add/Edit/Delete membership plans
- ✅ Add/Edit/Delete trainers (with image upload)
- ✅ Add/Delete gallery images (URL or file upload)
- ✅ Add/Edit/Delete testimonials
- ✅ View & delete enquiries

---

## 🛠️ Build for Production

```bash
npm run build
```

Deploy `dist/` folder to:
- [Vercel](https://vercel.com) (recommended — free)
- [Netlify](https://netlify.com)
- Any static hosting

---

## 📱 Features

- ✅ Fully responsive (mobile-first)
- ✅ Dark neon theme (black + red/blue)
- ✅ Framer Motion animations
- ✅ Supabase Auth (admin)
- ✅ Supabase DB (all data)
- ✅ Supabase Storage (images)
- ✅ Row Level Security
- ✅ WhatsApp integration
- ✅ BMI Calculator
- ✅ Animated counters
- ✅ Gallery modal
- ✅ SEO meta tags
- ✅ Environment variables

---

## 🌐 WhatsApp Setup

Update `VITE_WHATSAPP_NUMBER` in `.env.local` with your number in international format (no `+`):
```
VITE_WHATSAPP_NUMBER=919876543210  ← for +91 98765 43210
```
