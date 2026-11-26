import express from "express";
import booksRouter from "./routers/books.js";

// Setup
const app = express();
const port = 3000;

// Routing
app.get("/", (req, res) => {
  res.send("This is the library API homepage");
});

// CRUD for books
app.use("/books", booksRouter);

// Server Start
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`),
);
