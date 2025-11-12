import Form from 'react-bootstrap/Form';
import './FilterByTitle.css'

/*
  FilterByTitle
  - Composant contrôlé simple pour la recherche par titre.
  - Props:
     - searchTitle: chaîne actuelle de recherche (value de l'input)
     - setsearchTitle: setter pour mettre à jour la valeur de recherche
  - Utilise un Form.Control de react-bootstrap pour l'UI.
*/
function FilterByTitle({searchTitle, setsearchTitle}) {
  return (
    <div className="filter-by-title">
      {/* Input contrôlé: value pilotée par la prop searchTitle
          onChange appelle setsearchTitle pour mettre à jour le parent */}
      <Form.Control
        type="text"
        placeholder="Search movies by title..."
        value={searchTitle}
        onChange={(e) => setsearchTitle(e.target.value)}
      />
    </div>
  );
}

export default FilterByTitle;