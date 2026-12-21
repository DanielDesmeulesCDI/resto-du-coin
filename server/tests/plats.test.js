import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import app, { plats } from "../index.js";

const platsInitiaux = [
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

beforeEach(() => {
  plats.splice(0, plats.length, ...platsInitiaux);
});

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
    const reponse = await request(app).patch("/api/plats/1").send({
      prix: 18,
      populaire: false,
    });

    expect(reponse.status).toBe(200);
    expect(reponse.body.prix).toBe(18);
    expect(reponse.body.populaire).toBe(false);
  });

  it("retourne le statut 404 si l'id n'existe pas", async () => {
    const reponse = await request(app).patch("/api/plats/999").send({
      prix: 18,
    });

    expect(reponse.status).toBe(404);
  });
});

describe("DELETE /api/plats/:id", () => {
  it("supprime un plat existant avec le statut 200", async () => {
    const reponse = await request(app).delete("/api/plats/2");

    expect(reponse.status).toBe(200);
  });

  it("retourne le statut 404 si l'id n'existe pas", async () => {
    const reponse = await request(app).delete("/api/plats/999");

    expect(reponse.status).toBe(404);
  });
});
