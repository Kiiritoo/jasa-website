-- =====================================================
-- SkalaUp — Database Schema + Seed Data
-- Run this in: Supabase Dashboard → SQL Editor
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TABLES
-- =====================================================

CREATE TABLE IF NOT EXISTS portfolio_items (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL DEFAULT '',
  description   TEXT DEFAULT '',
  tags          TEXT[] DEFAULT '{}',
  gradient      TEXT DEFAULT 'linear-gradient(135deg, #7c5cfc 0%, #22d3ee 100%)',
  metrics       JSONB DEFAULT '[]',
  active        BOOLEAN DEFAULT true,
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pricing_plans (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT NOT NULL,
  tagline       TEXT DEFAULT '',
  price         TEXT NOT NULL,
  unit          TEXT DEFAULT '',
  duration      TEXT DEFAULT 'sekali bayar',
  features      JSONB DEFAULT '[]',
  cta           TEXT DEFAULT 'Pilih Paket',
  is_featured   BOOLEAN DEFAULT false,
  color         TEXT DEFAULT 'default',
  active        BOOLEAN DEFAULT true,
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  icon_name     TEXT DEFAULT 'monitor',
  title         TEXT NOT NULL,
  description   TEXT DEFAULT '',
  features      TEXT[] DEFAULT '{}',
  color         TEXT DEFAULT 'violet',
  is_featured   BOOLEAN DEFAULT false,
  active        BOOLEAN DEFAULT true,
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS process_steps (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  step_number   TEXT NOT NULL DEFAULT '01',
  title         TEXT NOT NULL,
  description   TEXT DEFAULT '',
  icon_name     TEXT DEFAULT 'help-circle',
  duration      TEXT DEFAULT '1-2 hari',
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name            TEXT NOT NULL,
  role            TEXT DEFAULT '',
  avatar_initials TEXT NOT NULL DEFAULT 'XX',
  avatar_color    TEXT DEFAULT '#7c5cfc',
  rating          INTEGER DEFAULT 5,
  text            TEXT NOT NULL,
  active          BOOLEAN DEFAULT true,
  order_index     INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id        UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name      TEXT NOT NULL,
  email     TEXT NOT NULL,
  phone     TEXT DEFAULT '',
  service   TEXT DEFAULT '',
  budget    TEXT DEFAULT '',
  message   TEXT NOT NULL,
  read_at   TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  password   TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- DISABLE RLS (all writes go through authenticated
-- Next.js Server Actions — secured by admin cookie)
-- =====================================================

ALTER TABLE portfolio_items     DISABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_plans       DISABLE ROW LEVEL SECURITY;
ALTER TABLE services            DISABLE ROW LEVEL SECURITY;
ALTER TABLE process_steps       DISABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials        DISABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users         DISABLE ROW LEVEL SECURITY;

-- =====================================================
-- SEED DATA (current hardcoded content)
-- =====================================================

-- Portfolio Items
INSERT INTO portfolio_items (title, category, description, tags, gradient, metrics, active, order_index) VALUES
  ('Ruang Kopi — Brand Website', 'Company Profile',
   'Website premium untuk brand kopi artisanal dengan storytelling visual yang kuat dan pengalaman immersive.',
   ARRAY['Next.js','Framer Motion','Sanity CMS'],
   'linear-gradient(135deg, #7c5cfc 0%, #c084fc 100%)',
   '[{"val":"+240%","label":"Traffic"},{"val":"0.8s","label":"Load Time"}]', true, 1),

  ('Arkana Property — Landing Page', 'Landing Page',
   'Landing page high-conversion untuk developer properti dengan 3D visualization dan form terintegrasi CRM.',
   ARRAY['React','GSAP','HubSpot API'],
   'linear-gradient(135deg, #22d3ee 0%, #7c5cfc 100%)',
   '[{"val":"+180%","label":"Leads"},{"val":"4.2%","label":"Conversion"}]', true, 2),

  ('Warung Digital — E-Commerce', 'E-Commerce',
   'Platform marketplace untuk UMKM lokal dengan fitur manajemen multi-vendor dan payment gateway lengkap.',
   ARRAY['Next.js','Stripe','PostgreSQL'],
   'linear-gradient(135deg, #10b981 0%, #22d3ee 100%)',
   '[{"val":"500+","label":"Produk"},{"val":"98%","label":"Uptime"}]', true, 3),

  ('MediQ — Health Dashboard', 'Web App',
   'Aplikasi manajemen klinik dengan real-time scheduling, rekam medis digital, dan laporan analitik mendalam.',
   ARRAY['React','Node.js','WebSocket'],
   'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
   '[{"val":"1200+","label":"Pasien"},{"val":"60%","label":"Efisiensi"}]', true, 4),

  ('Kreatif Agency — Portfolio', 'Company Profile',
   'Website agency kreatif dengan animasi lush dan gallery portfolio yang memukau para klien potensial.',
   ARRAY['Next.js','Three.js','Lenis'],
   'linear-gradient(135deg, #ec4899 0%, #7c5cfc 100%)',
   '[{"val":"+320%","label":"Engagement"},{"val":"98","label":"PageSpeed"}]', true, 5),

  ('LogiTrack — SaaS Platform', 'Web App',
   'Platform SaaS untuk manajemen logistik dengan tracking real-time, dashboard analytics, dan API publik.',
   ARRAY['React','FastAPI','PostgreSQL'],
   'linear-gradient(135deg, #7c5cfc 0%, #22d3ee 100%)',
   '[{"val":"50+","label":"Perusahaan"},{"val":"99.9%","label":"Uptime"}]', true, 6);

-- Pricing Plans
INSERT INTO pricing_plans (name, tagline, price, unit, duration, features, cta, is_featured, color, active, order_index) VALUES
  ('Starter', 'Untuk bisnis baru yang butuh kehadiran online',
   '1-2,5', 'juta', 'sekali bayar',
   '[{"text":"Website 5 halaman","included":true},{"text":"Desain custom (template based)","included":true},{"text":"Responsive mobile","included":true},{"text":"SEO basic on-page","included":true},{"text":"Form kontak","included":true},{"text":"Domain + Hosting 1 tahun","included":true},{"text":"CMS / Admin panel","included":false},{"text":"Integrasi API eksternal","included":false},{"text":"Revisi unlimited","included":false}]',
   'Pilih Starter', false, 'default', true, 1),

  ('Professional', 'Solusi lengkap untuk bisnis yang serius tumbuh',
   '5', 'juta', 'sekali bayar',
   '[{"text":"Website hingga 15 halaman","included":true},{"text":"Desain custom 100% original","included":true},{"text":"Responsive semua device","included":true},{"text":"SEO full optimization","included":true},{"text":"Form + Live Chat integration","included":true},{"text":"Domain + Hosting 1 tahun","included":true},{"text":"CMS / Admin panel","included":true},{"text":"Integrasi 1 API eksternal","included":true},{"text":"Revisi unlimited (30 hari)","included":true}]',
   'Pilih Professional', true, 'gradient', true, 2),

  ('Enterprise', 'Untuk kebutuhan kompleks & skala besar',
   'Custom', '', 'diskusi bersama',
   '[{"text":"Halaman & fitur unlimited","included":true},{"text":"Desain sistem yang komprehensif","included":true},{"text":"Web App / SaaS development","included":true},{"text":"SEO + Performance audit","included":true},{"text":"Integrasi API & third-party unlimited","included":true},{"text":"Custom CMS & dashboard","included":true},{"text":"Dedicated project manager","included":true},{"text":"Support & maintenance 6 bulan","included":true},{"text":"SLA & priority response","included":true}]',
   'Hubungi Kami', false, 'dark', true, 3);

-- Services
INSERT INTO services (icon_name, title, description, features, color, is_featured, active, order_index) VALUES
  ('monitor', 'Company Profile',
   'Website representatif yang membangun kepercayaan dan memperkuat brand identity bisnis Anda secara profesional.',
   ARRAY['Desain premium custom','SEO-optimized','CMS mudah dikelola','Responsive semua device'],
   'violet', false, true, 1),

  ('lightning', 'Landing Page',
   'Halaman konversi tinggi yang dirancang khusus untuk mengubah pengunjung menjadi pelanggan nyata.',
   ARRAY['Conversion-focused','A/B test ready','Fast loading < 2s','Integrasi CRM/email'],
   'cyan', true, true, 2),

  ('cart', 'E-Commerce',
   'Toko online lengkap dengan sistem pembayaran, manajemen stok, dan pengalaman belanja yang menyenangkan.',
   ARRAY['Payment gateway','Admin dashboard','Inventory system','Mobile-first UX'],
   'violet', false, true, 3),

  ('code', 'Web App Custom',
   'Aplikasi web berfitur lengkap yang disesuaikan dengan kebutuhan bisnis spesifik dan alur kerja unik Anda.',
   ARRAY['Full-stack development','Real-time features','API integration','Scalable architecture'],
   'cyan', false, true, 4),

  ('pencil', 'Redesign & Revamp',
   'Transformasi website lama Anda menjadi pengalaman digital modern yang segar, cepat, dan relevan.',
   ARRAY['UX audit menyeluruh','Performance boost','Modern tech stack','Data migration'],
   'violet', false, true, 5),

  ('box', 'Maintenance & Support',
   'Jaminan ketenangan pikiran dengan monitoring 24/7, update berkala, dan dukungan teknis responsif.',
   ARRAY['Monitoring 24/7','Backup otomatis','Update rutin','Priority support'],
   'cyan', false, true, 6);

-- Process Steps
INSERT INTO process_steps (step_number, title, description, icon_name, duration, order_index) VALUES
  ('01', 'Discovery & Konsultasi',
   'Kami mulai dengan memahami bisnis, target audiens, dan tujuan Anda secara mendalam melalui sesi konsultasi gratis.',
   'help-circle', '1–2 hari', 1),

  ('02', 'Desain & Wireframing',
   'Tim desainer kami merancang prototype visual yang stunning — Anda approve dulu sebelum lanjut ke development.',
   'pencil', '2–3 hari', 2),

  ('03', 'Development',
   'Kode bersih, performa tinggi, dan scalable. Kami build dengan teknologi modern untuk hasil yang solid dan cepat.',
   'code', '5–14 hari', 3),

  ('04', 'Review & Revisi',
   'Anda mendapat akses untuk mengecek hasil dan memberikan feedback. Kami revisi hingga Anda benar-benar puas.',
   'eye', '2–3 hari', 4),

  ('05', 'Launch & Deploy',
   'Website diluncurkan ke live server dengan setup domain, SSL, dan semua konfigurasi teknis yang diperlukan.',
   'send', '1 hari', 5);

-- Testimonials
INSERT INTO testimonials (name, role, avatar_initials, avatar_color, rating, text, active, order_index) VALUES
  ('Budi Santoso', 'CEO, Arkana Property', 'BS', '#7c5cfc', 5,
   'Landing page yang dibuat SkalaUp benar-benar luar biasa. Dalam 2 minggu pertama, leads kami naik 180%. Desainnya premium, loadingnya cepat, dan tim sangat responsif dalam setiap revisi.',
   true, 1),

  ('Sari Indrawati', 'Founder, Ruang Kopi', 'SI', '#22d3ee', 5,
   'Saya sangat puas dengan hasilnya. Website brand kopi kami sekarang terlihat sekelas brand internasional. Prosesnya transparan, komunikasinya jelas, dan deliverynya tepat waktu. Recommended banget!',
   true, 2),

  ('Dr. Ahmad Fauzi', 'Direktur, Klinik MediQ', 'AF', '#10b981', 5,
   'Dashboard manajemen klinik yang mereka bangun benar-benar mengubah operasional kami. Efisiensi naik 60%, antrian lebih teratur, dan pasien lebih puas. Tim SkalaUp sangat profesional dan ahli.',
   true, 3),

  ('Rina Maharani', 'Owner, Warung Digital', 'RM', '#f59e0b', 5,
   'Platform e-commerce kami dibangun dari nol dalam 3 minggu. Fitur multi-vendor, payment gateway, dan inventory system semua berjalan sempurna. Harga sangat worth it untuk kualitas yang didapat.',
   true, 4),

  ('Dian Pratiwi', 'CMO, Kreatif Agency', 'DP', '#ec4899', 5,
   'Portfolio website kami sekarang adalah karya seni digital. Animasinya smooth, performanya tinggi, dan setiap klien yang melihat langsung terkesan. SkalaUp benar-benar paham estetika.',
   true, 5),

  ('Hendra Wijaya', 'CTO, LogiTrack', 'HW', '#7c5cfc', 5,
   'SaaS platform kami membutuhkan arsitektur yang solid dan scalable. SkalaUp delivered beyond expectation — kode bersih, dokumentasi lengkap, dan sistem yang sudah melayani 50+ perusahaan tanpa kendala.',
   true, 6);

-- Admin User
INSERT INTO admin_users (email, password) VALUES
  ('admin@gmail.com', 'gbzky9vk_170408');
