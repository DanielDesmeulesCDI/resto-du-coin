import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import CartePlat from '../components/CartePlat';

vi.mock('../context/PanierContext', () => ({
  usePanier: () => ({
    ajouterAuPanier: vi.fn(),
  }),
}));

describe('CartePlat', () => {
  it('affiche le nom du plat et son prix', () => {
    render(
      <CartePlat
        plat={{
          id: 1,
          nom: 'Burger Resto du Coin',
          categorie: 'Plats principaux',
          prix: 16.5,
          populaire: false,
        }}
      />
    );

    expect(screen.getByText('Burger Resto du Coin')).toBeInTheDocument();
    expect(screen.getByText('16.50 $')).toBeInTheDocument();
  });

  it('affiche Coup de cœur! uniquement si le plat est populaire', () => {
    const { rerender } = render(
      <CartePlat
        plat={{
          id: 1,
          nom: 'Burger Resto du Coin',
          categorie: 'Plats principaux',
          prix: 16.5,
          populaire: true,
        }}
      />
    );

    expect(screen.getByText(/Coup de (?:cœur|coeur)!/i)).toBeInTheDocument();

    rerender(
      <CartePlat
        plat={{
          id: 1,
          nom: 'Burger Resto du Coin',
          categorie: 'Plats principaux',
          prix: 16.5,
          populaire: false,
        }}
      />
    );

    expect(screen.queryByText(/Coup de (?:cœur|coeur)!/i)).not.toBeInTheDocument();
  });
});
