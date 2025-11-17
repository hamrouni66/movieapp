import MovieList from './components/MovieList';
import './App.css';
// import {moviesData} from './moviesData';
import { useState } from 'react';
import AddMovie from './components/addmovie/AddMovie';
import FilterByTitle from './components/FilterByTitle';
import Rating from './components/Rating';
import { useMovies } from './components/context/MoviesContext';
/*
  App (composant racine)
  - Charge les données initiales depuis `moviesData` et les met dans l'état local `movies`.
  - Gère la recherche par titre via `searchTitle`.
  - Fournit une fonction `movieadd` passée au composant `AddMovie` pour ajouter un film à la liste.
  - Rend les composants enfants:
    - FilterByTitle: input de recherche (contrôlé)
    - Rating: filtre de la note minimale via étoiles (contrôlé)
    - AddMovie: modal/formulaire pour ajouter un film
    - MovieList: affiche les films filtrés
*/
function App() {
  // État principal: liste des films (initialisée depuis moviesData)
  //const [movies, setmovies] = useState(moviesData);
  const {movies, setmovies} = useMovies();

  // État pour la chaîne de recherche (filtrage des titres)
  const [searchTitle, setsearchTitle] = useState("");

  // État pour la note minimale sélectionnée via le composant Rating
  const [searchRate, setsearchRate] = useState(0);

  /*
    movieadd
    - Handler passé à AddMovie. Reçoit un nouvel objet film et l'ajoute
      à la liste existante en créant un nouveau tableau (immutabilité).
    - Remarque: le nom de la prop / fonction (`movieadd`) est simple ;
      vous pouvez le renommer en `addMovie` pour respecter la convention camelCase si vous le souhaitez.
  */
  const movieadd = (newmovie) => {
    setmovies([...movies, newmovie]);
  }

  return (
    <div className="App">
      {/* Titre de l'application */}
      <h1 style={{color:"white"}}>MovieList</h1>

      {/* Barre de recherche (contrôlée par `searchTitle`) */}
      <FilterByTitle searchTitle={searchTitle} setsearchTitle={setsearchTitle} />

      <Rating
        searchRate={searchRate}
        setsearchRate={setsearchRate}
        isRating={false}
      />
      {/* Composant pour ajouter un nouveau film (ouvre un modal) */}
      <AddMovie movieadd={movieadd} />

      {/* Liste des films filtrée par `searchTitle` */}
      <MovieList
        movies={movies}
        searchTitle={searchTitle}
        searchRate={searchRate}
      />
    </div>
  );
}

export default App;
