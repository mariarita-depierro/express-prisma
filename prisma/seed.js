import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/index.js";

// Definizione dell'adapter
const adapter = new PrismaMariaDb(process.env.DATABASE_URL);

// Definizione del client
const prisma = new PrismaClient({
  adapter: adapter,
});

// Dichiarazione funzione per il seed
async function main() {
  console.log("Seeding started");

  // Rimozione dati precedenti
  await prisma.category.deleteMany();

  // Generazione categorie
  const categoriesNames = ["Mystery", "Adventure", "Fantasy"];

  await prisma.category.createMany({
    data: categoriesNames.map((cat) => ({
      name: cat,
    })),
  });

  // Lettura di tutte le categorie
  const categories = await prisma.category.findMany();
  console.log(categories);
}

main()
  .catch((e) => {
    console.log(e);
    process.exit(1); // termina il processo nel terminale in caso di errore
  })
  .finally(() => prisma.$disconnect()); // chiude la connessione al DB
