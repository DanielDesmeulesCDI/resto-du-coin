import { Link } from 'react-router-dom';

function Header({ nbArticlesPanier }) {
  return (
    <header className="entete">
      <h1>Le Resto du Coin</h1>
      <p>Cuisine réconfortante et produits locaux depuis 1995</p>

      <nav className="navigation">
        <Link to="/" className="lien-nav">
          Menu & Panier ({nbArticlesPanier})
        </Link>
        <Link to="/suggestions" className="lien-nav">
          Suggestions du Chef
        </Link>
        <Link to="/admin" className="lien-nav">
          Espace Employés
        </Link>
      </nav>

    </header>
  );
}

export default Header;
