import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// BASE URL /books

// INDEX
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

export default router;
