import { useState, useEffect } from 'react';

function SuggestionsChef() {
    const [recettes, setRecettes] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        // Appel à une API publique gratuite
        fetch(
            'https://themealdb.com/api/json/v1/1/filter.php?c=Seafood'
        )
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Impossible de joindre le serveur');
                }
                return res.json();
            })
            .then((data) => {
                // On garde seulement les 4 premières recettes
                setRecettes(data.meals.slice(0, 4));
                setChargement(false);
            })
            .catch((err) => {
                setErreur(err.message);
                setChargement(false);
            });
    }, []);

    if (chargement) return <p className="message-info">Chargement des suggestions du chef...</p>;
    if (erreur) return <p className="message-erreur">Erreur : {erreur}</p>;

    return (
        <section className="suggestions-chef">
            <h2>Suggestions du Chef</h2>
            <div className="grille-suggestions">
                {recettes.map((recette) => (
                    <div key={recette.idMeal} className="carte-suggestion">
                        <img src={recette.strMealThumb} alt={recette.strMeal} />
                        <h4>{recette.strMeal}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default SuggestionsChef;
