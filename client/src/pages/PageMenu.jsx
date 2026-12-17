import { useState } from 'react';
import CartePlat from '../components/CartePlat';
import Panier from '../components/Panier';
import { useMenu } from '../context/MenuContext';


function PageMenu() {
    const { listePlats } = useMenu();

    const [categorieActive, setCategorieActive] = useState('Tous');
    const categories =
        ['Tous', 'Plats principaux', 'Entrées & Salades',
            'Sandwichs', 'Desserts', 'Boissons'];

    const platsFiltres = categorieActive == 'Tous'
        ? listePlats
        : listePlats.filter((plat) => plat.categorie == categorieActive);

    return (
        <>
            <h2 className="compteur">Notre Menu ({platsFiltres.length} plats)</h2>

            <div className="filtres">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={categorieActive == cat
                            ? 'btn-filtre actif'
                            : 'btn-filtre'}
                        onClick={() => setCategorieActive(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grille-plats">
                {platsFiltres.map((plat) => (
                    <CartePlat
                        key={plat.id}
                        plat={plat}
                    />
                ))}
            </div>

            <Panier />
        </>
    );
}

export default PageMenu;