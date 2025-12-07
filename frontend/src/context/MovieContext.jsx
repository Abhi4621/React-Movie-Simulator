import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext= () => useContext(MovieContext);

export const MovieProvider = ({children}) => {
  
  const [favorites,setFavorites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");

    if (storedFavs) {
      try {
        setFavorites(JSON.parse(storedFavs));
        console.log('Loaded favorites from localStorage:', JSON.parse(storedFavs));
      } catch (err) {
        console.error('Failed to parse favorites from localStorage', err);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    console.log('Saved favorites to localStorage:', favorites);

  }, [favorites]);
  const addToFavorites = (movie) => {
    setFavorites((prev) => {
      // avoid duplicates
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) {
        console.log('Movie already in favorites:', movie.id);
        return prev;
      }
      const next = [...prev, movie];
      console.log('Adding to favorites:', movie.id);
      return next;
    })
  }
  const removeFromFavorites = (movieId) => {
    setFavorites((prev) => {
      const next = prev.filter((movie) => movie.id !== movieId);
      console.log('Removed from favorites:', movieId);
      return next;
    });
  }

  const isFavorite = (movieId) => {

    return favorites.some((movie) => movie.id === movieId);

  }
  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  }
  return <MovieContext.Provider value={value}>
    {children}
  </MovieContext.Provider>
}

