import { supabase } from './supabase';
import type { Database } from './database.types';

type HeroImage = Database['public']['Tables']['hero_images']['Row'];
type MenuItem = Database['public']['Tables']['menu_items']['Row'];
type ClosedDay = Database['public']['Tables']['closed_days']['Row'];
type SiteSetting = Database['public']['Tables']['site_settings']['Row'];

// ============ AUTH ============
export const authApi = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// ============ HERO IMAGES ============
export const heroApi = {
  async getAll(): Promise<HeroImage[]> {
    const { data, error } = await supabase
      .from('hero_images')
      .select('*')
      .order('section');
    if (error) throw error;
    return data || [];
  },

  async update(section: 'about' | 'menu' | 'shop', imageUrl: string) {
    const { data, error } = await supabase
      .from('hero_images')
      .upsert(
        { section, image_url: imageUrl, updated_at: new Date().toISOString() },
        { onConflict: 'section' }
      )
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};

// ============ MENU ITEMS ============
export const menuApi = {
  async getAll(): Promise<MenuItem[]> {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('is_active', true)
      .order('display_order');
    if (error) throw error;
    return data || [];
  },

  async getAllAdmin(): Promise<MenuItem[]> {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('display_order');
    if (error) throw error;
    return data || [];
  },

  async create(item: Database['public']['Tables']['menu_items']['Insert']) {
    const { data, error } = await supabase
      .from('menu_items')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: Database['public']['Tables']['menu_items']['Update']) {
    const { data, error } = await supabase
      .from('menu_items')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('menu_items')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};

// ============ CLOSED DAYS ============
export const scheduleApi = {
  async getClosedDays(year: number, month: number): Promise<ClosedDay[]> {
    const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
    const endDate = `${year}-${String(month).padStart(2, '0')}-31`;
    
    const { data, error } = await supabase
      .from('closed_days')
      .select('*')
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date');
    if (error) throw error;
    return data || [];
  },

  async addClosedDay(date: string, reason?: string) {
    const { data, error } = await supabase
      .from('closed_days')
      .insert({ date, reason })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async removeClosedDay(id: string) {
    const { error } = await supabase
      .from('closed_days')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};

// ============ SITE SETTINGS ============
export const settingsApi = {
  async getAll(): Promise<Record<string, string>> {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*');
    if (error) throw error;
    
    return (data || []).reduce((acc, item) => {
      acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);
  },

  async update(key: string, value: string) {
    const { data, error } = await supabase
      .from('site_settings')
      .upsert(
        { key, value, updated_at: new Date().toISOString() },
        { onConflict: 'key' }
      )
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
