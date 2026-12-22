import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../index.js";

async function creerPlat(nom = "Plat de test") {
  const reponse = await request(app).post("/api/plats").send({
    nom,
    categorie: "Plats principaux",
    prix: 12,
    populaire: false,
  });

  expect(reponse.status).toBe(201);
  return reponse.body;
}

describe("GET /api/plats", () => {
  it("retourne un tableau avec le statut 200", async () => {
    const reponse = await request(app).get("/api/plats");

    expect(reponse.status).toBe(200);
    expect(Array.isArray(reponse.body)).toBe(true);
  });
});

describe("POST /api/plats", () => {
  it("crée un plat valide avec le statut 201", async () => {
    const reponse = await request(app).post("/api/plats").send({
      nom: "Salade du Coin",
      categorie: "Entrées & Salades",
      prix: 12,
      populaire: false,
    });

    expect(reponse.status).toBe(201);
    expect(reponse.body.nom).toBe("Salade du Coin");
    await request(app).delete(`/api/plats/${reponse.body.id}`);
  });

  it("rejette un plat sans nom avec le statut 400", async () => {
    const reponse = await request(app).post("/api/plats").send({
      categorie: "Desserts",
      prix: 8,
    });

    expect(reponse.status).toBe(400);
  });

  it("rejette un plat avec un prix négatif avec le statut 400", async () => {
    const reponse = await request(app).post("/api/plats").send({
      nom: "Plat à prix négatif",
      categorie: "Plats principaux",
      prix: -5,
    });

    expect(reponse.status).toBe(400);
  });
});

describe("PATCH /api/plats/:id", () => {
  it("modifie un plat existant avec le statut 200", async () => {
    const plat = await creerPlat("Plat à modifier");
    const reponse = await request(app).patch(`/api/plats/${plat.id}`).send({
      prix: 18,
      populaire: false,
    });

    expect(reponse.status).toBe(200);
    expect(reponse.body.prix).toBe(18);
    expect(reponse.body.populaire).toBe(false);
    await request(app).delete(`/api/plats/${plat.id}`);
  });

  it("retourne le statut 404 si l'id n'existe pas", async () => {
    const plat = await creerPlat("Plat PATCH supprimé");
    await request(app).delete(`/api/plats/${plat.id}`);

    const reponse = await request(app).patch(`/api/plats/${plat.id}`).send({
      prix: 18,
    });

    expect(reponse.status).toBe(404);
  });
});

describe("DELETE /api/plats/:id", () => {
  it("supprime un plat existant avec le statut 200", async () => {
    const plat = await creerPlat("Plat à supprimer");
    const reponse = await request(app).delete(`/api/plats/${plat.id}`);

    expect(reponse.status).toBe(200);
  });

  it("retourne le statut 404 si l'id n'existe pas", async () => {
    const plat = await creerPlat("Plat DELETE supprimé");
    await request(app).delete(`/api/plats/${plat.id}`);

    const reponse = await request(app).delete(`/api/plats/${plat.id}`);

    expect(reponse.status).toBe(404);
  });
});
