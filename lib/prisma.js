import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/index.js";

// Definizione dell'adapter
const adapter = new PrismaMariaDb(process.env.DATABASE_URL);

// Definizione del client
const prisma = new PrismaClient({
  adapter: adapter,
});

export default prisma;
