import { usePanier } from '../context/PanierContext';

function Panier() {
  const { panier, retirerDuPanier, validerCommande } = usePanier();

  //Calcul du total
  let total = 0;
  panier.forEach((item) => {
    total += item.prix;
  });

  return (
    <aside className="panier">
      <h2> Votre Commande ({panier.length})</h2>
      {total >= 50 && <p className="badge">
        Vous avez droit à la livraison gratuite!</p>}

      {panier.length == 0 ? (
        <p className="panier-vide">Votre panier est vide.
          Cliquez sur « + Ajouter » pour commander.</p>
      ) : (
        <>
          <ul className="liste-panier">
            {panier.map((item, index) => (
              <li key={index} className="item-panier">
                <span>{item.nom}</span>
                <div>
                  <strong>{item.prix.toFixed(2)} $</strong>

                  <button
                    className="btn-retirer"
                    onClick={() => retirerDuPanier(index)}
                    title="Retirer"
                  >
                    X
                  </button>

                </div>
              </li>
            ))}
          </ul>

          <div className="panier-total">
            <span>Total :</span>
            <strong>{total.toFixed(2)} $</strong>
          </div>

          <button className="btn-commander" onClick={validerCommande}>
            Confirmer la commande
          </button>
        </>
      )}
    </aside>
  );
}

export default Panier;
