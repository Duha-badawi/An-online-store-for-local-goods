import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type FavoritesValue = {
  favorites: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
};

const STORAGE_KEY = '@local-thread/favorites';
const FavoritesContext = createContext<FavoritesValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) setFavorites(JSON.parse(value) as number[]);
      })
      .catch((error: unknown) => console.warn('Could not load saved pieces', error));
  }, []);

  const toggleFavorite = useCallback((id: number) => {
    Haptics.selectionAsync().catch(() => undefined);
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        .catch((error: unknown) => console.warn('Could not save pieces', error));
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    favorites,
    isFavorite: (id: number) => favorites.includes(id),
    toggleFavorite,
  }), [favorites, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error('useFavorites must be used within FavoritesProvider');
  return value;
}