import cors from "cors";
import express from "express";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const plats = [
  {
    id: 1,
    nom: "Burger Resto du Coin",
    categorie: "Plats principaux",
    prix: 16.5,
    populaire: true,
  },
  {
    id: 2,
    nom: "Poutine du Coin",
    categorie: "Plats principaux",
    prix: 13.99,
    populaire: true,
  },
];

app.get("/api/plats", (req, res) => {
  res.json(plats);
});

app.get("/api/plats/:id", (req, res) => {
  const id = Number(req.params.id);
  const plat = plats.find((item) => item.id === id);

  if (!plat) {
    return res.status(404).json({ message: "Plat introuvable." });
  }

  return res.json(plat);
});

app.post("/api/plats", (req, res) => {
  const { nom, categorie, prix, populaire } = req.body ?? {};

  if (typeof nom !== "string" || nom.trim() === "") {
    return res.status(400).json({ message: "Le nom du plat est obligatoire." });
  }

  if (typeof prix !== "number" || !Number.isFinite(prix) || prix <= 0) {
    return res.status(400).json({ message: "Le prix doit être supérieur à 0." });
  }

  const nouveauPlat = {
    id: Date.now(),
    nom: nom.trim(),
    categorie,
    prix,
    populaire,
  };

  plats.push(nouveauPlat);
  return res.status(201).json(nouveauPlat);
});

app.delete("/api/plats/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = plats.findIndex((plat) => plat.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Plat introuvable." });
  }

  plats.splice(index, 1);
  return res.status(200).json({ message: "Plat supprimé avec succès." });
});

app.patch("/api/plats/:id", (req, res) => {
  const id = Number(req.params.id);
  const plat = plats.find((item) => item.id === id);

  if (!plat) {
    return res.status(404).json({ message: "Plat introuvable." });
  }

  const { prix, populaire } = req.body ?? {};

  if (prix !== undefined) {
    plat.prix = prix;
  }

  if (populaire !== undefined) {
    plat.populaire = populaire;
  }

  return res.json(plat);
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`API disponible sur le port ${PORT}`);
  });
}

export { app, plats };
export default app;
