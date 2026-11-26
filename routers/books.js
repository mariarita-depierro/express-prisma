import express from "express";

const router = express.Router();

// BASE URL /books

// INDEX
router.get("/", (req, res) => {
  res.send("List of books");
});

export default router;
