import { createContext, useState, useEffect, useContext } from 'react';
import { plats as platsInitiaux } from '../data/menu';

const MenuContext = createContext();

export function MenuProvider({ children }) {

    const [listePlats, setListePlats] = useState(() => {
        const sauvegarde = localStorage.getItem('resto_menu');
        return sauvegarde ? JSON.parse(sauvegarde) : platsInitiaux;
    });

    useEffect(() => {
        localStorage.setItem('resto_menu', JSON.stringify(listePlats));
    }, [listePlats]);

    const ajouterPlat = (nouveauPlat) => {
        setListePlats([...listePlats, nouveauPlat]);
    };

    return (
        <MenuContext.Provider value={{
            listePlats,
            ajouterPlat,
        }}>
            {children}
        </MenuContext.Provider>
    );
}

export function useMenu() {
    return useContext(MenuContext);
}