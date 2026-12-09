import express from "express";
import prisma from "../lib/prisma.js";
import {
  destroy,
  index,
  show,
  store,
  update,
} from "../controllers/bookController.js";

const router = express.Router();

// BASE URL /books

// ----- INDEX - list of resources ------------
router.get("/", index);

// ------- SHOW - detail of a specific resource (id) --------
router.get("/:id", show);

// --------- STORE - create a new resource ---------
router.post("/", store);

// ---------  UPDATE - modify of a specific resource ----------

router.patch("/:id", update);

// -------- DESTROY - delete a specific resource -----
router.delete("/:id", destroy);

export default router;
