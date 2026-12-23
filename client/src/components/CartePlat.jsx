import { usePanier } from '../context/PanierContext';

function CartePlat({ plat }) {
    const { ajouterAuPanier } = usePanier();

    return (
        <article className="carte-plat">
            <div className="carte-entete">
                <h3>{plat.nom}</h3>
                {/* La mention s'affiche seulement si plat.populaire est true */}
                {plat.populaire && <span className="badge">Coup de cœur!</span>}
            </div>
            <p className="categorie">Catégorie : {plat.categorie}</p>
            <p className="prix">{plat.prix.toFixed(2)} $</p>
            <button
                className="btn-ajouter"
                onClick={() => ajouterAuPanier(plat)}
            >
                + Ajouter
            </button>
        </article>
    );
}

export default CartePlat;
