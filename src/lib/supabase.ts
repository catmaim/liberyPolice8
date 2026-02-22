import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      documents: {
        Row: {
          id: string
          order_no: string
          title: string
          category: string
          unit_id: number
          status: string
          file_path: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_no: string
          title: string
          category: string
          unit_id: number
          status?: string
          file_path?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_no?: string
          title?: string
          category?: string
          unit_id?: number
          status?: string
          file_path?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
