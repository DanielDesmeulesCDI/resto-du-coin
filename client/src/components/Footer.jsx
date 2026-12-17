function Footer() {
  const anneeActuelle = new Date().getFullYear();

  return (
    <footer className="pied-page">
      <p>© {anneeActuelle} Le Resto du Coin — 123 Rue Principale. Tous droits réservés.</p>
    </footer>
  );
}

export default Footer;
