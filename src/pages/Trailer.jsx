// Trailer.jsx
// - Page dédiée pour afficher la bande-annonce d'un film.
// - Récupère l'ID depuis l'URL (route param) et lit le film depuis le contexte `useMovies()`.
// - Affiche : titre, description, affiche (poster), note et le lecteur (iframe YouTube ou <video> si fichier direct).
import React, { useState,useEffect } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import Rating from '../components/Rating';
import { useMovies } from '../components/context/MoviesContext';


const Trailer = () => {
  const { movies } = useMovies();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!movies) return;
    // Find by id with loose equality to tolerate string/number ids
    const found = movies.find((el) => String(el.id) === String(id));
    setMovie(found || null);
  }, [id, movies]);

  // Convert common YouTube URLs to an embeddable URL
  const getEmbedUrl = (trailerUrl) => {
    if (!trailerUrl) return null;
    try {
      const url = new URL(trailerUrl);
      const hostname = url.hostname.toLowerCase();

      // youtube.com/watch?v=VIDEO_ID
      if (hostname.includes('youtube.com')) {
        const v = url.searchParams.get('v');
        if (v) return `https://www.youtube.com/embed/${v}`;
        // If it's already an embed path, return original
        if (url.pathname.includes('/embed/')) return trailerUrl;
      }

      // youtu.be/VIDEO_ID
      if (hostname === 'youtu.be') {
        const vid = url.pathname.replace('/', '');
        if (vid) return `https://www.youtube.com/embed/${vid}`;
      }

      // Otherwise return original url (may be an mp4 or other provider)
      return trailerUrl;
    } catch (e) {
      // If URL constructor fails, try simple heuristics
      if (trailerUrl.includes('youtube')) {
        const match = trailerUrl.match(/v=([\w-]{11})/);
        if (match) return `https://www.youtube.com/embed/${match[1]}`;
      }
      return trailerUrl;
    }
  };
  if (!movie) {
    return (
      <div style={{ minHeight: '100vh', textAlign: 'center' }}>
        <h2 style={{ color: 'white' }}>Chargement...</h2>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(movie.trailer);
  const isYoutubeEmbed = embedUrl && embedUrl.includes('youtube.com/embed');
  const isVideoFile = /\.(mp4|webm|ogg)(\?|$)/i.test(String(movie.trailer || ''));

  return (
    <div style={{minHeight: "100vh", textAlign:"center"}}>
      <h1>{movie?.title}</h1>
      {/* Description courte du film */}
      <p style={{ color: '#eee', maxWidth: 800, margin: '0 auto 1rem' }}>{movie.description}</p>
      <Container>
        <Row style={{margin:"5%",backgroundColor:"beige",padding:"1%"}}>
            <Col md={4} style={{ textAlign: 'center' }}> 
              <Button variant="info" style={{marginBottom:"2%"}} onClick={() => navigate(-1)}>Go Back</Button>
              {/* Affiche / poster */}
              {movie.posterUrl && (
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  style={{ width: '100%', marginTop: '1rem', borderRadius: 6 }}
                />
              )}
              {/* Note simple */}
              <div style={{ marginTop: '0.5rem' }}>
                <strong>Note:</strong> {movie.rate} / 5
                <div style={{ marginTop: 6 }}>
                  <Rating rate={movie.rate} isRating={true} />
                </div>
              </div>
            </Col>
            <Col md={8}>
                {isVideoFile ? (
                  <video controls style={{ width: '100%' }} src={movie.trailer}>
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe
                    width="100%"
                    height="315"
                    src={isYoutubeEmbed ? embedUrl : movie.trailer}
                    title={movie.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
            </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Trailer
