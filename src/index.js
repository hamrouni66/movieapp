import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Home';
import { BrowserRouter } from 'react-router-dom';
import MoviesProvider from './components/context/MoviesContext';

// Point d'entrée de l'application React
// - BrowserRouter: active le routage côté client
// - MoviesProvider: contexte global pour partager la liste de films
// - Home: composant racine qui contient les Routes

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <MoviesProvider>
     <Home />
    </MoviesProvider>
    </BrowserRouter> 
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

