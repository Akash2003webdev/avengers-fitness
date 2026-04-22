-- ============================================================
-- Avengers Fitness Center — Supabase Database Schema
-- Run this in your Supabase SQL Editor to set up all tables
-- ============================================================

-- 1. Members table
CREATE TABLE IF NOT EXISTS members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  plan TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Plans table
CREATE TABLE IF NOT EXISTS plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  features JSONB DEFAULT '[]',
  badge TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Trainers table
CREATE TABLE IF NOT EXISTS trainers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT NOT NULL,
  experience TEXT,
  image_url TEXT,
  instagram TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Gallery table
CREATE TABLE IF NOT EXISTS gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  caption TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  review TEXT NOT NULL,
  duration TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Enquiries table
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Plans, Trainers, Gallery, Testimonials: anyone can READ
CREATE POLICY "Public can read plans" ON plans FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read trainers" ON trainers FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read gallery" ON gallery FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read testimonials" ON testimonials FOR SELECT TO anon USING (true);

-- Members & Enquiries: anyone can INSERT (join form / contact form)
CREATE POLICY "Anyone can join" ON members FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Anyone can enquire" ON enquiries FOR INSERT TO anon WITH CHECK (true);

-- Authenticated users (admin) can do everything
CREATE POLICY "Admin full access members" ON members FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access plans" ON plans FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access trainers" ON trainers FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access gallery" ON gallery FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access testimonials" ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access enquiries" ON enquiries FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- Storage Bucket
-- ============================================================
-- Run this in Supabase Storage or via the dashboard:
-- 1. Create a bucket named: fitness-images
-- 2. Set it to PUBLIC
-- 3. Add policy: allow authenticated users to upload

INSERT INTO storage.buckets (id, name, public) VALUES ('fitness-images', 'fitness-images', true)
ON CONFLICT DO NOTHING;

-- Allow public read
CREATE POLICY "Public read fitness images" ON storage.objects FOR SELECT TO anon USING (bucket_id = 'fitness-images');
-- Allow admin upload
CREATE POLICY "Admin upload fitness images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'fitness-images');
-- Allow admin delete
CREATE POLICY "Admin delete fitness images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'fitness-images');

-- ============================================================
-- Seed Data (optional — remove if not needed)
-- ============================================================

INSERT INTO plans (name, price, features, badge) VALUES
  ('Monthly',   999,  '["Full Gym Access","Locker Room","Free Weights","Cardio Equipment","Member App"]', NULL),
  ('Quarterly', 2499, '["Everything in Monthly","Personal Trainer (2x/month)","Diet Consultation","Body Composition Analysis","Priority Booking"]', 'Popular'),
  ('Yearly',    7999, '["Everything in Quarterly","Unlimited PT Sessions","Nutrition Plan","Supplement Discount 20%","Guest Passes (4)","Free T-Shirt"]', 'Best Value')
ON CONFLICT DO NOTHING;

INSERT INTO testimonials (name, rating, review, duration) VALUES
  ('Arun Kumar',  5, 'Lost 15kg in 3 months! The trainers are incredibly supportive and the equipment is top-notch. Best gym in Sattur!', '6 months member'),
  ('Kavitha M',   5, 'Avengers Fitness changed my life. The yoga classes are amazing and the atmosphere is so motivating!', '1 year member'),
  ('Suresh R',    5, 'Karthik sir helped me improve my deadlift from 80kg to 140kg. Incredible coaching!', '8 months member'),
  ('Meena P',     4, 'Clean facilities, professional staff, and affordable plans. My whole family is a member now!', '4 months member')
ON CONFLICT DO NOTHING;

INSERT INTO trainers (name, specialization, experience) VALUES
  ('Karthik Raja', 'Strength & Powerlifting', '8 Years'),
  ('Priya Devi',   'Yoga & Flexibility',       '6 Years'),
  ('Murugan S',    'Cardio & Weight Loss',     '5 Years'),
  ('Deepa K',      'HIIT & Functional Training','4 Years')
ON CONFLICT DO NOTHING;
