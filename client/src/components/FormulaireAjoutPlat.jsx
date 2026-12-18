import { useState } from 'react';
import { useMenu } from '../context/MenuContext';

function FormulaireAjoutPlat() {
      const { ajouterPlat } = useMenu();

    const [nouveauNom, setNouveauNom] = useState('');
    const [nouvelleCategorie, setNouvelleCategorie] =
        useState('Plats principaux');
    const [nouveauPrix, setNouveauPrix] = useState('');

    const handleAjoutPlat = async (e) => {
        // Empêche le rechargement de la page
        e.preventDefault();

        if (!nouveauNom.trim() || !nouveauPrix) return;

        const nouveauPlat = {
            nom: nouveauNom,
            categorie: nouvelleCategorie,
            prix: parseFloat(nouveauPrix),
            populaire: false
        };

        // Permet à App.jsx d'obtenir le plat à ajouter
        const platAjoute = await ajouterPlat(nouveauPlat);
        if (platAjoute) {
            setNouveauNom('');
            setNouveauPrix('');
        }
    };

    return (
        <section className="section-ajout">
            <h2>Espace Employés : Ajouter un plat au menu</h2>
            <form onSubmit={handleAjoutPlat}
                className="formulaire-plat">
                <input
                    type="text"
                    placeholder="Nom du plat (ex: Burger Bacon)"
                    value={nouveauNom}
                    onChange={(e) => setNouveauNom(e.target.value)}
                    required
                />
                <select
                    value={nouvelleCategorie}
                    onChange=
                    {(e) => setNouvelleCategorie(e.target.value)}
                >
                    <option value="Plats principaux">Plats principaux</option>
                    <option value="Entrées & Salades">Entrées & Salades</option>
                    <option value="Sandwichs">Sandwichs</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Boissons">Boissons</option>
                </select>
                <input
                    type="number"
                    step="0.01"
                    placeholder="Prix ($)"
                    value={nouveauPrix}
                    onChange={(e) => setNouveauPrix(e.target.value)}
                    required
                />
                <button type="submit" className="btn-ajouter">
                    Ajouter au menu
                </button>
            </form>
        </section>
    );
}

export default FormulaireAjoutPlat;