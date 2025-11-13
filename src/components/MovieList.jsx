import MovieCard from "./MovieCard"
import './MovieList.css'

/*
  MovieList
  - Affiche une liste de films sous forme de cartes.
  - Props:
    - movies: tableau d'objets film
    - searchTitle: chaîne utilisée pour filtrer les films par titre
    - searchRate: note minimale à afficher
  - Comportement:
    - Filtre `movies` en fonction de `searchTitle` (insensible à la casse) et `searchRate`
     - Mappe chaque film sur un `MovieCard`.
  - Remarques:
     - Assurez-vous que la clé passée à MovieCard (ici movie.id) existe et est unique.
*/
const MovieList = ({movies, searchTitle , searchRate = 0}) => {
  return (
    <div>
      {/* Wrapper avec flex pour disposer les cartes */}
      <div className="movie-list-container" style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", margin: "3%" }}>
        {/*
          Filtre les films par titre (toLowerCase pour insensibilité à la casse)
          puis crée une MovieCard pour chaque film filtré.
        */}
        {movies
          .filter(movie => movie.title.toLowerCase().includes(searchTitle.toLowerCase()) && movie.rate >= searchRate)
          .map(movie => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
      </div>
    </div>
  )
}

export default MovieList
