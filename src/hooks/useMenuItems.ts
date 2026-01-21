import { useState, useEffect, useCallback } from 'react';
import { menuApi } from '@/lib/api';
import type { Database } from '@/lib/database.types';

type MenuItem = Database['public']['Tables']['menu_items']['Row'];
type MenuItemInsert = Database['public']['Tables']['menu_items']['Insert'];
type MenuItemUpdate = Database['public']['Tables']['menu_items']['Update'];

export function useMenuItems(isAdmin = false) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const data = isAdmin ? await menuApi.getAllAdmin() : await menuApi.getAll();
      setItems(data);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch menu items:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const createItem = useCallback(async (item: MenuItemInsert) => {
    try {
      const newItem = await menuApi.create(item);
      setItems(prev => [...prev, newItem]);
      return newItem;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  const updateItem = useCallback(async (id: string, updates: MenuItemUpdate) => {
    try {
      const updated = await menuApi.update(id, updates);
      setItems(prev => prev.map(item => item.id === id ? updated : item));
      return updated;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  const deleteItem = useCallback(async (id: string) => {
    try {
      await menuApi.delete(id);
      setItems(prev => prev.filter(item => item.id !== id));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    items,
    loading,
    error,
    createItem,
    updateItem,
    deleteItem,
    refetch: fetchItems,
  };
}
