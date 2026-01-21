import { useState, useEffect, useCallback } from 'react';
import { heroApi } from '@/lib/api';
import type { Database } from '@/lib/database.types';

type HeroImage = Database['public']['Tables']['hero_images']['Row'];

const DEFAULT_IMAGES = {
  about: "https://images.unsplash.com/photo-1641394535269-dbea1fa94ff1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  menu: "https://images.unsplash.com/photo-1685216680010-2b27c3ec9252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  shop: "https://images.unsplash.com/photo-1605474621663-7ed81a1dcd55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
};

interface HeroImagesState {
  about: string;
  menu: string;
  shop: string;
}

export function useHeroImages() {
  const [heroImages, setHeroImages] = useState<HeroImagesState>(DEFAULT_IMAGES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHeroImages = useCallback(async () => {
    try {
      setLoading(true);
      const data = await heroApi.getAll();
      
      const images = data.reduce((acc, item) => {
        acc[item.section] = item.image_url;
        return acc;
      }, { ...DEFAULT_IMAGES } as HeroImagesState);
      
      setHeroImages(images);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch hero images:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHeroImages();
  }, [fetchHeroImages]);

  const updateHeroImage = useCallback(async (section: 'about' | 'menu' | 'shop', imageUrl: string) => {
    try {
      await heroApi.update(section, imageUrl);
      setHeroImages(prev => ({ ...prev, [section]: imageUrl }));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    heroImages,
    loading,
    error,
    updateHeroImage,
    refetch: fetchHeroImages,
  };
}
