import { Button, Card } from "react-bootstrap"
import Rating from "./Rating";
import './MovieCard.css'

/*
  MovieCard
  - Affiche les informations d'un film utilisant les composants Card de react-bootstrap.
  - Props:
     - movie: objet film contenant au moins { title, description, posterUrl, rate }
  - Remarques:
     - Le nom des propriétés (posterUrl, rate, etc.) doit correspondre aux données fournies par le parent.
     - Le bouton "Go somewhere" est un placeholder ; vous pouvez le remplacer par une action réelle (détails, suppression...).
*/
const MovieCard = ({movie}) => {
  return (
    <div className="movie-card-wrapper">
      {/* Carte Bootstrap pour afficher les détails du film */}
      <Card className="movie-card">
        {/* Affiche l'image de l'affiche du film (poster) */}
        <Card.Img className="card-img-top" variant="top" src={movie.posterUrl} />
        <Card.Body>
          {/* Titre du film */}
          <Card.Title className="h-25">{movie.title}</Card.Title>

          {/* Description courte */}
          <Card.Text>
            {movie.description}
          </Card.Text>

          {/* Note / rate */}
          <Card.Text>
            {movie.rate} /5
          </Card.Text>
            <Rating rate={movie.rate} isRating={true} />
          {/* Bouton d'action (placeholder) */}
          <Button className="action-btn" variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
    </div>
  )
}

export default MovieCard
