import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Plan {
  id: string
  user_id: string
  item_name: string
  price: number
  merchant_link: string
  target_date: string
  status: 'planned' | 'completed' | 'validated' | 'rejected'
  created_at: string
}

export interface Receipt {
  id: string
  plan_id: string
  file_url: string
  uploaded_at: string
  validation_status: 'pending' | 'validated' | 'rejected'
}
