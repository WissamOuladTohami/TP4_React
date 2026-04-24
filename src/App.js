import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Accueil from './pages/Accueil';
import Article from './pages/Article';

/**
 * App shell.
 * Defines routes and provides the article dataset to page components.
 */
function App() {
  const [articles] = useState([
    { id: 1, titre: 'Premier article', contenu: 'Contenu du premier article.' },
    { id: 2, titre: 'Deuxième article', contenu: 'Contenu du deuxième article.' }
  ]);

  return (
    <BrowserRouter>
      <div className="App">
        <nav className="main-nav">
          <Link to="/" className="nav-link">
            Accueil
          </Link>
        </nav>

        <main className="app-content">
          <Routes>
            <Route path="/" element={<Accueil articles={articles} />} />
            <Route path="/article/:id" element={<Article articles={articles} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
