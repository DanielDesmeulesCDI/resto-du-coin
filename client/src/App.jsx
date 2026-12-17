import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PageMenu from './pages/PageMenu';
import PageSuggestions from './pages/PageSuggestions';
import PageAdmin from './pages/PageAdmin';
import { usePanier } from './context/PanierContext';

import './App.css';

function App() {
  const { panier } = usePanier();

  return (
    <div className="conteneur">

      <Header nbArticlesPanier={panier.length} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <PageMenu />
            }
          />
          <Route path="/suggestions" element={<PageSuggestions />} />
          <Route path="/admin"
            element={<PageAdmin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
