-- ============================================================
-- STERLING INSIGHT AI - SUPABASE DATABASE SCHEMA SETUP
-- Run this script in your Supabase SQL Editor to initialize
-- backend tables, sample data, and Row Level Security (RLS) policies.
-- ============================================================

-- 1. Research Publications & Marketplace Assets
CREATE TABLE IF NOT EXISTS public.research_publications (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  category TEXT NOT NULL,
  price NUMERIC DEFAULT 0,
  rating NUMERIC DEFAULT 5.0,
  downloads INTEGER DEFAULT 0,
  integrity_score INTEGER DEFAULT 98,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Consultation & Escrow Bookings
CREATE TABLE IF NOT EXISTS public.consultations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_role TEXT NOT NULL DEFAULT 'Student',
  expert_name TEXT NOT NULL,
  service_title TEXT NOT NULL,
  scheduled_date TEXT NOT NULL,
  status TEXT DEFAULT 'Confirmed',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. AI Copilot Chat Logs
CREATE TABLE IF NOT EXISTS public.ai_chat_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id TEXT NOT NULL,
  sender_role TEXT NOT NULL CHECK (sender_role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Course Enrollments
CREATE TABLE IF NOT EXISTS public.course_enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  student_role TEXT DEFAULT 'Student',
  progress_pct INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE public.research_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;

-- Create Anonymous/Public Access Policies for Applet
CREATE POLICY "Allow public read access to publications" 
  ON public.research_publications FOR SELECT USING (true);

CREATE POLICY "Allow public insert to consultations" 
  ON public.consultations FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on consultations" 
  ON public.consultations FOR SELECT USING (true);

CREATE POLICY "Allow public insert & select on ai_chat_logs" 
  ON public.ai_chat_logs FOR ALL USING (true);

CREATE POLICY "Allow public insert & select on course_enrollments" 
  ON public.course_enrollments FOR ALL USING (true);

-- Insert Initial Seed Data for Research Publications
INSERT INTO public.research_publications (id, title, author, category, price, rating, downloads, integrity_score, description)
VALUES 
  ('pub-01', 'Quantum Neural Networks in Academic Peer Review', 'Dr. Aris Thorne', 'Publications', 49.99, 4.9, 1280, 99, 'Comprehensive analysis of multi-agent neural consensus algorithms applied to double-blind academic validation.'),
  ('pub-[#02]', 'Autonomous LLM Agent Architectures for Bio-Informatics', 'Prof. Elena Rostova', 'Publications', 75.00, 4.8, 890, 97, 'Mathematical blueprints for agentic workflows parsing complex genomic sequencers.'),
  ('ds-01', 'Global Quantum Physics Citation Network Dataset (2020-2025)', 'Sterling Data Group', 'Datasets', 120.00, 5.0, 430, 100, 'Structured graph network of over 1.4M citations with verified DOI integrity tags.')
ON CONFLICT (id) DO NOTHING;
