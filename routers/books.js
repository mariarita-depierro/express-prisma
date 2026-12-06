import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// BASE URL /books

// INDEX - list of resources
router.get("/", async (req, res) => {
  const limit = req.query.limit;
  console.log(limit, typeof limit);

  // SELECT id, title, price FROM book LIMIT 3
  const books = await prisma.book.findMany({
    select: {
      id: true,
      title: true,
      price: true,
    },
    take: limit ? Number(limit) : undefined,
  });

  res.json(books);
});

// SHOW - detail of a specific resource (id)
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  console.log((id, typeof id));

  // Validazione sul formato dell'ID
  // id deve essere un numero intero
  if (!Number.isInteger(id)) {
    // 400 Bad request
    return res.status(400).json({
      error: "Invalid product id",
    });
  }

  // SELECT * FROM book WHERE id = id
  const book = await prisma.book.findUnique({
    where: {
      id,
    },
    include: {
      category: true,
    },
    omit: {
      categoryId: true,
    },
  });

  // findUnique ritorna null se non trova nessun record nella tabella
  if (!book) {
    res.status(404).json({
      error: "Book Not Found",
    });
    return;
  }

  res.json(book);
});

// STORE - create a new resource
router.post("/", async (req, res) => {
  const { title, author, description, price, categoryId } = req.body;

  // INSERT INTO
  const newBook = await prisma.book.create({
    data: {
      title,
      author,
      description,
      price,
      categoryId,
    },
    select: {
      id: true,
    },
  });

  res.status(201).json(newBook);
});

export default router;
