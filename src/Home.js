
// Home.js
// - Composant racine qui définit le layout global (Nave + Footer) et les Routes de l'application.
// - Routes principales : '/' pour la liste, '/movie/:id' pour la description et '/trailer/:id' pour la vidéo.
import { Route, Routes } from 'react-router-dom'
import App from './App'
import Description from './pages/Description'
import Erreur from './pages/Erreur'
import Nave from './components/Nave'
import Footer from './components/Footer'
import Trailer from './pages/Trailer'

const Home = () => {
  return (
    <div>
        <Nave />
      <Routes>
        <Route path='/' element={<App/>} />
  <Route path='/movie/:id' element={ <Description/>} />
  {/* Route dédiée pour la page Trailer */}
  <Route path='/trailer/:id' element={ <Trailer/>} />
        <Route path='*' element={<Erreur/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default Home
