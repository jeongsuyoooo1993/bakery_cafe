export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      hero_images: {
        Row: {
          id: string
          section: 'about' | 'menu' | 'shop'
          image_url: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          section: 'about' | 'menu' | 'shop'
          image_url: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          section?: 'about' | 'menu' | 'shop'
          image_url?: string
          created_at?: string
          updated_at?: string
        }
      }
      menu_items: {
        Row: {
          id: string
          name: string
          eng_name: string
          price: number
          image_url: string
          clip_path: string
          border_radius: string
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          eng_name: string
          price: number
          image_url: string
          clip_path?: string
          border_radius?: string
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          eng_name?: string
          price?: number
          image_url?: string
          clip_path?: string
          border_radius?: string
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      site_content: {
        Row: {
          id: string
          key: string
          value: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: Json
          created_at?: string
          updated_at?: string
        }
      }
      closed_days: {
        Row: {
          id: string
          date: string
          reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          date: string
          reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          date?: string
          reason?: string | null
          created_at?: string
        }
      }
      site_settings: {
        Row: {
          id: string
          key: string
          value: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
