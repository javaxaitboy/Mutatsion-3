import { useState, useEffect } from 'react';

// Storage key constant
const FAVORITES_KEY = 'world_explorer_favorites';

// Global listeners registry to handle inter-hook syncing instantly after change
const listeners = new Set<() => void>();

/**
 * Hook to read, write, toggle, and synchronize favorite country CCA3 codes.
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleUpdate = () => {
      try {
        const stored = localStorage.getItem(FAVORITES_KEY);
        setFavorites(stored ? JSON.parse(stored) : []);
      } catch {
        // Fallback
      }
    };

    listeners.add(handleUpdate);
    return () => {
      listeners.delete(handleUpdate);
    };
  }, []);

  const toggleFavorite = (cca3: string) => {
    let updated: string[];
    const code = cca3.toUpperCase();
    if (favorites.includes(code)) {
      updated = favorites.filter((item) => item !== code);
    } else {
      updated = [...favorites, code];
    }

    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to persist favorites to localStorage', err);
    }

    // Trigger state propagation
    listeners.forEach((listener) => listener());
  };

  const isFavorite = (cca3: string): boolean => {
    return favorites.includes(cca3.toUpperCase());
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}
