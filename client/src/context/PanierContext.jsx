import { createContext, useState, useEffect, useContext } from 'react';

const PanierContext = createContext();

export function PanierProvider({ children }) {
    const [panier, setPanier] = useState(() => {
        const sauvegarde = localStorage.getItem('resto_panier');
        return sauvegarde ? JSON.parse(sauvegarde) : [];
    });

    useEffect(() => {
        localStorage.setItem('resto_panier',
            JSON.stringify(panier));
    }, [panier]);

    const ajouterAuPanier = (plat) =>
        setPanier([...panier, plat]);
    const retirerDuPanier = (index) =>
        setPanier(panier.filter((_, i) => i !== index));
    const validerCommande = () => {
        alert(`Merci ! Votre commande de ${panier.length} article(s) a été envoyée.`);
        setPanier([]);
    };

    return (
        <PanierContext.Provider value={{
            panier,
            ajouterAuPanier,
            retirerDuPanier,
            validerCommande
        }}>
            {children}
        </PanierContext.Provider>
    );
}

export function usePanier() {
    return useContext(PanierContext);
}