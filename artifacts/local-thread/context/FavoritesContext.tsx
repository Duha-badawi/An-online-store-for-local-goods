import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type FavoritesValue = {
  favorites: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  persistenceError: string | null;
};

const STORAGE_KEY = '@local-thread/favorites';
const FavoritesContext = createContext<FavoritesValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [persistenceError, setPersistenceError] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) {
          const parsed: unknown = JSON.parse(value);
          if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'number')) {
            throw new Error('Saved pieces are in an unexpected format');
          }
          setFavorites(parsed);
        }
        setPersistenceError(null);
      })
      .catch((error: unknown) => {
        setPersistenceError('Saved pieces could not be loaded on this device.');
        console.warn('Could not load saved pieces', error);
      });
  }, []);

  const toggleFavorite = useCallback((id: number) => {
    Haptics.selectionAsync().catch(() => undefined);
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        .then(() => setPersistenceError(null))
        .catch((error: unknown) => {
          setPersistenceError('This change could not be saved on this device.');
          console.warn('Could not save pieces', error);
        });
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    favorites,
    isFavorite: (id: number) => favorites.includes(id),
    toggleFavorite,
    persistenceError,
  }), [favorites, persistenceError, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error('useFavorites must be used within FavoritesProvider');
  return value;
}