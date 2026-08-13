import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Retrieve Supabase environment variables from import.meta.env or process.env
const supabaseUrl = 
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SUPABASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VITE_SUPABASE_URL) ||
  '';

const supabaseAnonKey = 
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SUPABASE_ANON_KEY) ||
  (typeof process !== 'undefined' && process.env && process.env.VITE_SUPABASE_ANON_KEY) ||
  '';

export const isSupabaseConfigured = (): boolean => {
  return Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http'));
};

let supabaseInstance: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient | null => {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!supabaseInstance) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseInstance;
};

export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Supabase Database Table Definitions
export interface DatabasePublication {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  rating: number;
  downloads: number;
  integrityScore: number;
  description: string;
  created_at?: string;
}

export interface DatabaseBooking {
  id?: string;
  user_role: string;
  expert_name: string;
  service_title: string;
  scheduled_date: string;
  status: string;
  notes?: string;
  created_at?: string;
}

export interface DatabaseAIChatLog {
  id?: string;
  agent_id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  created_at?: string;
}
