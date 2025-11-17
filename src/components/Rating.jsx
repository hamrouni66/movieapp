// Rating.jsx
// - Composant d'affichage / sélection de note utilisant `antd` Rate.
// - Mode lecture seule: passer `isRating={true}` et `rate` pour afficher une note désactivée.
// - Mode filtre: passer `searchRate` + `setsearchRate` (setter) pour choisir une note minimale.
// - Export default: fonction React.
import { Rate } from 'antd';

const desc = ['terrible', 'bad', 'normal', 'good', 'wonderful'];

const Rating = ({ searchRate = 0, setsearchRate, rate = 0, isRating = false }) => {
  if (isRating) {
    return <Rate value={rate} disabled />;
  }

  return (
    <Rate
      tooltips={desc}
      onChange={(value) => setsearchRate?.(value)}
      value={searchRate}
    />
  );
};

export default Rating;