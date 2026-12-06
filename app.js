import express from "express";
import booksRouter from "./routers/books.js";
import errorsHandler from "./middlewares/errorsHandler.js";
import notFound from "./middlewares/notFound.js";

// Setup
const app = express();
const port = 3000;

app.use(express.json());

// Routing
app.get("/", (req, res) => {
  res.send("This is the library API homepage");
});

// CRUD for books
app.use("/books", booksRouter);

app.use(errorsHandler);

app.use(notFound);

// Server Start
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`),
);
