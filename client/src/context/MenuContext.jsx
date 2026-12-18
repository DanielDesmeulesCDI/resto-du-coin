import { createContext, useState, useEffect, useContext } from 'react';
//import { plats as platsInitiaux } from '../data/menu';

const MenuContext = createContext();

export function MenuProvider({ children }) {

    const [listePlats, setListePlats] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        const chargerPlats = async () => {
            try {
                const reponse = await fetch('http://localhost:3000/api/plats');
                if (!reponse.ok) throw new Error('Erreur lors du chargement du menu');
                const donnees = await reponse.json();
                setListePlats(donnees);
            } catch (err) {
                setErreur(err.message);
            } finally {
                setChargement(false);
            }
        };

        chargerPlats();
    }, []);

    const ajouterPlat = async (nouveauPlat) => {
        try {
            const reponse = await fetch('http://localhost:3000/api/plats', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(nouveauPlat),
            });

            if (!reponse.ok) {
                throw new Error("Erreur lors de l'ajout du plat");
            }

            const platAjoute = await reponse.json();
            setListePlats((platsActuels) => [...platsActuels, platAjoute]);
            setErreur(null);
            return platAjoute;
        } catch (err) {
            setErreur(err.message);
            return null;
        }
    };

    const supprimerPlat = async (id) => {
        try {
            const reponse = await fetch(`http://localhost:3000/api/plats/${id}`, {
                method: 'DELETE',
            });

            if (!reponse.ok) {
                throw new Error('Erreur lors de la suppression du plat');
            }

            setListePlats((platsActuels) =>
                platsActuels.filter((plat) => plat.id !== id)
            );
            setErreur(null);
        } catch (err) {
            setErreur(err.message);
        }
    };

    const modifierPlat = async (id, modifications) => {
        try {
            const reponse = await fetch(`http://localhost:3000/api/plats/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(modifications),
            });

            if (!reponse.ok) {
                throw new Error('Erreur lors de la modification du plat');
            }

            const platModifie = await reponse.json();
            setListePlats((platsActuels) =>
                platsActuels.map((plat) =>
                    plat.id === id ? platModifie : plat
                )
            );
            setErreur(null);
            return platModifie;
        } catch (err) {
            setErreur(err.message);
            return null;
        }
    };

    return (
        <MenuContext.Provider value={{
            listePlats,
            plats: listePlats,
            chargement,
            erreur,
            ajouterPlat,
            supprimerPlat,
            modifierPlat,
        }}>
            {children}
        </MenuContext.Provider>
    );
}

export function useMenu() {
    return useContext(MenuContext);
}