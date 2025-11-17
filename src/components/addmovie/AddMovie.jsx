
import { useState } from 'react'
import './AddMovie.css'
import {Button, Modal,Form } from 'react-bootstrap';

/*
 AddMovie component
 - Affiche un bouton qui ouvre un modal Bootstrap pour ajouter un film.
 - Props:
    - movieadd: fonction appelée à la soumission pour ajouter le film (attend un objet film).
 - Comportement:
    - Utilise des inputs contrôlés (state local) pour collecter title, description, posterURL et rate.
    - À la soumission, appelle movieadd(...) puis remet les champs à vide et ferme le modal.
*/
const AddMovie = ({movieadd}) => {
  // ---------------------- état du modal (open/close) ----------------------
  // show: boolean qui controle l'affichage du Modal Bootstrap
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  // ---------------------------------------------------------------------

  // États locaux pour les champs du formulaire (inputs contrôlés)
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rate, setRate] = useState("");
  const [trailer, setTrailer] = useState("");
  /*
    handleSubmit
    - Empêche le rechargement de la page (preventDefault)
    - Construit l'objet film et appelle la prop movieadd
    - Réinitialise les champs et ferme le modal
    - Note: l'ID ici est basé sur Date.now() (simple mais suffisant pour un petit demo)
  */
  const handleSubmit = (e) => {
    e.preventDefault();
    movieadd({id:Date.now(),title,description,rate ,posterUrl:posterURL,trailer});
    setTitle("");
    setDescription("");
    setRate("");
    setPosterURL("");
    handleClose();
    setTrailer("");
  }
    
  return (
    <div>
      {/* Bouton d'ouverture du modal */}
      <Button variant="secondary" onClick={handleShow}>
        Add Movie
      </Button>

      {/* Modal Bootstrap contenant le formulaire d'ajout */}
      <Modal show={show} onHide={handleClose}>
         <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>Add your favorite movie...</Modal.Title>
        </Modal.Header>
        <Modal.Body>
               
      {/* Title: input texte contrôlé */}
      <Form.Group className="mb-3" >
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </Form.Group>

      {/* Description: textarea contrôlé */}
      <Form.Group className="mb-3" >
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Enter movie description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>

      {/* Rate: note du film (1-5) - champ contrôlé
          NOTE: il n'y avait pas de onChange pour ce champ dans la version originale.
          Ici on laisse la logique existante intacte (nous n'ajoutons pas d'onChange automatique),
          mais il est recommandé d'ajouter setRate dans onChange pour que le champ soit réellement contrôlé.
      */}
      <Form.Group className="mb-3" >
        <Form.Label>Rate</Form.Label>
        <Form.Control type="number" value={rate} placeholder="1-5"  onChange={(e)=>setRate(e.target.value)}/>
      </Form.Group>

      {/* Poster URL: URL de l'affiche (contrôlé) */}
      <Form.Group className="mb-3" >
        <Form.Label>Poster URL</Form.Label>
        <Form.Control
          type="url"
          placeholder="Enter movie poster URL"
          value={posterURL}
          onChange={(e) => setPosterURL(e.target.value)}
        />
      </Form.Group>
      {/* //trailer */}
       <Form.Group className="mb-3" >
        <Form.Label>trailer URL</Form.Label>
        <Form.Control
          type="url"
          placeholder="Enter movie trailer URL"
          value={trailer}
          onChange={(e) => setTrailer(e.target.value)}
        />
      </Form.Group>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          {/*
            Save Changes: bouton de soumission
            - type="submit" déclenche handleSubmit
            - disabled tant que les champs nécessaires sont vides
          */}
          <Button
            variant="primary"
            type="submit"
            onClick={handleClose}
            disabled={!title.trim() || !description.trim() || !posterURL.trim()   || !rate.trim() || !trailer.trim()}
          >
            Save Changes
          </Button>
        </Modal.Footer>
         </Form>
      </Modal>
     
    </div>
  )
}

export default AddMovie
