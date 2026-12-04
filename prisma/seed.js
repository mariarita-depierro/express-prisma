import prisma from "../lib/prisma.js";

const randomArrayIndex = (length) => Math.floor(Math.random() * length);

// Dichiarazione funzione per il seed
async function main() {
  console.log("Seeding started");

  // Rimozione dati precedenti
  await prisma.book.deleteMany();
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

  // Generazione dei books
  // Preparazione dell'array books

  const books = [];
  for (let index = 0; index < 10; index++) {
    books.push({
      title: `Book ${index + 1}`,
      author: `Lorem Ipsum`,
      description: `Description for book ${index + 1}`,
      price: 17.5,

      categoryId: categories[randomArrayIndex(categories.length)].id,
    });
  }

  // Invio query al DB per l'inserimento
  await prisma.book.createMany({
    data: books,
  });
}

main()
  .catch((e) => {
    console.log(e);
    process.exit(1); // termina il processo nel terminale in caso di errore
  })
  .finally(() => prisma.$disconnect()); // chiude la connessione al DB
