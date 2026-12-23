import cors from "cors";
import express from "express";
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { configurerClientStatique } from './client.js';

const app = express();
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/plats', async (req, res) => {
  try {
    const plats = await prisma.plat.findMany({
      orderBy: { id: 'asc' },
    });
    res.json(plats);
  } catch (err) {
    console.error('Erreur détaillée :', err);
    res.status(500).json({ message: 'Erreur serveur lors de la récupération.' });
  }
});

app.get("/api/plats/:id", async (req, res) => {
  const id = Number(req.params.id);
 
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID invalide." });
  }
  try {
    const plat = await prisma.plat.findUnique({
      where: { id },
    });

    if (!plat) {
      return res.status(404).json({ message: "Plat introuvable." });
    }
    return res.json(plat);
  } catch (err) {
    console.error("Erreur lors de la récupération du plat :", err);
    return res.status(500).json({ message: "Erreur serveur." });
  }
});

app.post("/api/plats", async (req, res) => {
  const { nom, categorie, prix, populaire } = req.body ?? {};

  if (typeof nom !== "string" || nom.trim() === "") {
    return res.status(400).json({ message: "Le nom du plat est obligatoire." });
  }

  if (typeof prix !== "number" || !Number.isFinite(prix) || prix <= 0) {
    return res.status(400).json({ message: "Le prix doit être supérieur à 0." });
  }

  try {
    const nouveauPlat = await prisma.plat.create({
      data: {
        nom: nom.trim(),
        categorie: categorie || "Plats principaux",
        prix,
        populaire: Boolean(populaire),
      },
    });

    return res.status(201).json(nouveauPlat);
  } catch (err) {
    console.error("Erreur lors de la création du plat :", err);
    return res.status(500).json({ message: "Erreur serveur lors de la création." });
  }
});

app.delete("/api/plats/:id", async (req, res) => {
  const id = Number(req.params.id);
 
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID invalide." });
  }

  try {
    await prisma.plat.delete({
      where: { id },
    });

    return res.status(200).json({ message: "Plat supprimé avec succès." });
  } catch (err) {
    // Code d'erreur Prisma P2025 : l'enregistrement à supprimer n'existe pas
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Plat introuvable." });
    }

    console.error("Erreur lors de la suppression du plat :", err);
    return res.status(500).json({ message: "Erreur serveur lors de la suppression." });
  }
});


app.patch("/api/plats/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID invalide." });
  }

  const { prix, populaire } = req.body ?? {};
  const modifications = {};

  if (prix !== undefined) {
    modifications.prix = prix;
  }

  if (populaire !== undefined) {
    modifications.populaire = populaire;
  }

  try {
    const plat = await prisma.plat.update({
      where: { id },
      data: modifications,
    });

    return res.json(plat);
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Plat introuvable." });
    }

    console.error("Erreur lors de la modification du plat :", err);
    return res.status(500).json({ message: "Erreur serveur lors de la modification." });
  }
});

configurerClientStatique(app);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`API disponible sur le port ${PORT}`);
  });
}

export { app };
export default app;
