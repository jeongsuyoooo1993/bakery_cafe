import { useState, useEffect, useCallback } from 'react';
import { scheduleApi } from '@/lib/api';
import type { Database } from '@/lib/database.types';

type ClosedDay = Database['public']['Tables']['closed_days']['Row'];

export function useClosedDays(year: number, month: number) {
  const [closedDays, setClosedDays] = useState<ClosedDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClosedDays = useCallback(async () => {
    try {
      setLoading(true);
      const data = await scheduleApi.getClosedDays(year, month);
      setClosedDays(data);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch closed days:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    fetchClosedDays();
  }, [fetchClosedDays]);

  const addClosedDay = useCallback(async (date: string, reason?: string) => {
    try {
      const newDay = await scheduleApi.addClosedDay(date, reason);
      setClosedDays(prev => [...prev, newDay]);
      return newDay;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  const removeClosedDay = useCallback(async (id: string) => {
    try {
      await scheduleApi.removeClosedDay(id);
      setClosedDays(prev => prev.filter(day => day.id !== id));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  }, []);

  const isClosedDay = useCallback((date: string) => {
    return closedDays.some(day => day.date === date);
  }, [closedDays]);

  return {
    closedDays,
    loading,
    error,
    addClosedDay,
    removeClosedDay,
    isClosedDay,
    refetch: fetchClosedDays,
  };
}
