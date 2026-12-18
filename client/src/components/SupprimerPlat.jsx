import { useEffect, useState } from 'react';
import { useMenu } from '../context/MenuContext';

function SupprimerPlat() {
    const { plats, supprimerPlat, modifierPlat } = useMenu();
    const [prixModifies, setPrixModifies] = useState({});

    useEffect(() => {
        setPrixModifies((prixActuels) => {
            const nouveauxPrix = {};
            plats.forEach((plat) => {
                nouveauxPrix[plat.id] = prixActuels[plat.id] ?? plat.prix;
            });
            return nouveauxPrix;
        });
    }, [plats]);

    const modifierPrix = async (plat) => {
        const prix = parseFloat(prixModifies[plat.id]);
        if (!Number.isFinite(prix) || prix <= 0) return;
        await modifierPlat(plat.id, { prix });
    };

    return (
        <section className="panier suppression-plats">
            <h2>Gérer les plats</h2>
            <ul className="liste-panier liste-suppression-plats">
                {plats.map((plat) => (
                    <li key={plat.id} className="item-panier item-suppression-plat">
                        <span>{plat.nom} - {plat.prix.toFixed(2)} $</span>
                        <button
                            type="button"
                            onClick={() => modifierPlat(plat.id, { populaire: !plat.populaire })}
                        >
                            {plat.populaire ? 'Populaire : oui' : 'Populaire : non'}
                        </button>
                        <input
                            type="number"
                            step="0.01"
                            value={prixModifies[plat.id] ?? plat.prix}
                            onChange={(event) => setPrixModifies((prixActuels) => ({
                                ...prixActuels,
                                [plat.id]: event.target.value,
                            }))}
                        />
                        <button type="button" onClick={() => modifierPrix(plat)}>
                            Modifier le prix
                        </button>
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
