import { useMenu } from '../context/MenuContext';

function SupprimerPlat() {
    const { plats, supprimerPlat } = useMenu();

    return (
        <section className="panier suppression-plats">
            <h2>Supprimer un plat</h2>
            <ul className="liste-panier liste-suppression-plats">
                {plats.map((plat) => (
                    <li key={plat.id} className="item-panier item-suppression-plat">
                        <span>{plat.nom} - {plat.prix.toFixed(2)} $</span>
                        <button
                            type="button"
                            className="btn-retirer"
                            onClick={() => supprimerPlat(plat.id)}
                            title="Supprimer"
                            aria-label={`Supprimer ${plat.nom}`}
                        >
                            X
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default SupprimerPlat;
