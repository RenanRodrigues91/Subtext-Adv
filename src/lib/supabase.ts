import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Template {
  id: string;
  name: string;
  original_text: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface Replacement {
  id: string;
  template_id: string;
  field_name: string;
  placeholder: string;
  replacement_value: string;
  created_at: string;
}
