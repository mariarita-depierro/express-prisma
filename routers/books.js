import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// BASE URL /books

// INDEX
router.get("/", async (req, res) => {
  // SELECT * FROM book LIMIT 3
  const books = await prisma.book.findMany();

  res.json(books);
});

export default router;
