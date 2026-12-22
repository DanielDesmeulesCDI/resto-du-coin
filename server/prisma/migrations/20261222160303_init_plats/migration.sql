-- CreateTable
CREATE TABLE "Plat" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "categorie" TEXT NOT NULL DEFAULT 'Plats principaux',
    "prix" DOUBLE PRECISION NOT NULL,
    "populaire" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Plat_pkey" PRIMARY KEY ("id")
);
