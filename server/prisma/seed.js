import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.plat.deleteMany();
  await prisma.plat.createMany({
    data: [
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
      {
        id: 3,
        nom: "Salade du Coin",
        categorie: "Entrées & Salades",
        prix: 12,
        populaire: false,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
