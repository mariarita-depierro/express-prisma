import express from "express";

// Setup
const app = express();
const port = 3000;

// Routing
app.get("/", (req, res) => {
  res.send("This is the library API homepage");
});

// Server Start
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`),
);
