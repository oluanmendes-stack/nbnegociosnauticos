import { useState, useEffect } from "react";

const FAVORITES_KEY = "favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(new Set(JSON.parse(stored)));
      }
    } catch (error) {
      console.error("Failed to load favorites:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(Array.from(favorites)),
      );
    }
  }, [favorites, isLoaded]);

  const toggleFavorite = (boatId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(boatId)) {
        newFavorites.delete(boatId);
      } else {
        newFavorites.add(boatId);
      }
      return newFavorites;
    });
  };

  const isFavorited = (boatId: string) => favorites.has(boatId);

  const getFavoriteCount = () => favorites.size;

  const getFavoriteBoats = (boats: any[]) => {
    return boats.filter((boat) => favorites.has(boat.id));
  };

  return {
    favorites,
    toggleFavorite,
    isFavorited,
    getFavoriteCount,
    getFavoriteBoats,
  };
}
