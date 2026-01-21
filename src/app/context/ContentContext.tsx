import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

// Default Data
const DEFAULT_HERO_IMAGES = {
  about: "https://images.unsplash.com/photo-1641394535269-dbea1fa94ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  menu: "https://images.unsplash.com/photo-1685216680010-2b27c3ec9252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  shop: "https://images.unsplash.com/photo-1605474621663-7ed81a1dcd55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
};

export interface MenuItem {
  id: string;
  name: string;
  eng_name: string;
  price: number;
  image_url: string;
  clip_path: string;
  border_radius: string;
  display_order: number;
  is_active: boolean;
}

interface ContentState {
  heroImages: {
    about: string;
    menu: string;
    shop: string;
  };
  menuItems: MenuItem[];
  loading: boolean;
  updateHeroImage: (section: 'about' | 'menu' | 'shop', url: string) => Promise<void>;
  fetchMenuItems: () => Promise<void>;
  createMenuItem: (item: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;
}

const ContentContext = createContext<ContentState | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [heroImages, setHeroImages] = useState(DEFAULT_HERO_IMAGES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch hero images from Supabase
  const fetchHeroImages = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('hero_images')
        .select('*');
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        const images = data.reduce((acc: typeof DEFAULT_HERO_IMAGES, item: any) => {
          acc[item.section as keyof typeof DEFAULT_HERO_IMAGES] = item.image_url;
          return acc;
        }, { ...DEFAULT_HERO_IMAGES });
        setHeroImages(images);
      }
    } catch (error) {
      console.error('Error fetching hero images:', error);
    }
  }, []);

  // Fetch menu items from Supabase
  const fetchMenuItems = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('is_active', true)
        .order('display_order');
      
      if (error) throw error;
      setMenuItems(data || []);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchHeroImages(), fetchMenuItems()]);
      setLoading(false);
    };
    init();
  }, [fetchHeroImages, fetchMenuItems]);

  const updateHeroImage = async (section: 'about' | 'menu' | 'shop', url: string) => {
    try {
      const { error } = await supabase
        .from('hero_images')
        .upsert({ section, image_url: url, updated_at: new Date().toISOString() }, { onConflict: 'section' });
      
      if (error) throw error;
      
      setHeroImages(prev => ({ ...prev, [section]: url }));
    } catch (error) {
      console.error('Error updating hero image:', error);
      throw error;
    }
  };

  const createMenuItem = async (item: Omit<MenuItem, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .insert(item)
        .select()
        .single();
      
      if (error) throw error;
      if (data) setMenuItems(prev => [...prev, data]);
    } catch (error) {
      console.error('Error creating menu item:', error);
      throw error;
    }
  };

  const updateMenuItem = async (id: string, updates: Partial<MenuItem>) => {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      if (data) setMenuItems(prev => prev.map(item => item.id === id ? data : item));
    } catch (error) {
      console.error('Error updating menu item:', error);
      throw error;
    }
  };

  const deleteMenuItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('menu_items')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setMenuItems(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting menu item:', error);
      throw error;
    }
  };

  return (
    <ContentContext.Provider value={{ 
      heroImages, 
      menuItems,
      loading,
      updateHeroImage,
      fetchMenuItems,
      createMenuItem,
      updateMenuItem,
      deleteMenuItem
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
