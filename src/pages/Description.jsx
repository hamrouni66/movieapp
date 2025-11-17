// Description.jsx
// - Page affichant la description détaillée d'un film identifié par son `id` dans l'URL.
// - Utilise le contexte `useMovies()` pour récupérer l'objet film correspondant.
import React, { useState,useEffect } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';

import { useMovies } from '../components/context/MoviesContext';


const Description = () => {
  const {movies} = useMovies();
    const paraps= useParams();
    const[movie,setmovie]=useState ({});
    useEffect(() => {
      setmovie(movies.find((el) => el.id === +paraps.id));
      
    }, [paraps.id, movies]);
    const navigate = useNavigate();
  return (
    <div style={{minHeight: "100vh", textAlign:"center"}}>
      <h1>{movie.title}</h1>
      <Container>
        <Row style={{margin:"5%",backgroundColor:"beige",padding:"1%"}}>
            <Col md={8}> {movie.description}
            <Button variant="info" style={{marginBottom:"2%"}} onClick={() => navigate(-1)}>Go Back</Button>
            </Col>
          
        </Row>
      </Container>
    </div>
  )
}

export default Description
