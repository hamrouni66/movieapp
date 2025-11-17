// MoviesContext.jsx
// - Fournit un contexte React pour partager la liste des films (`movies`) dans l'application.
// - Lit/écrit le stockage local (localStorage) pour persister les films ajoutés par l'utilisateur.
// - Exporte `useMovies()` pour récupérer `movies` et `setmovies` depuis n'importe quel composant enfant.
import React, { createContext, useContext, useEffect, useState } from 'react'
import moviesData from '../../moviesData';
const MovieContext = createContext();
const MoviesProvider = ({children}) => {
const moviesStorage =() => { 
    const moviesSaved = localStorage.getItem("movies");   
    return moviesSaved ? JSON.parse(moviesSaved) : moviesData;
};
    const [movies,setmovies] = useState (moviesStorage);
    useEffect(() => {
      localStorage.setItem("movies",JSON.stringify(movies));
    },[movies]);


  return (
   <MovieContext.Provider value={{movies,setmovies}}>{children}</MovieContext.Provider>
  )
}
export const useMovies =() => useContext(MovieContext);
export default MoviesProvider
