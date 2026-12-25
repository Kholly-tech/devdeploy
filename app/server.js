import express from "express";
import "dotenv/config";
import noteRoutes from "./routes/noteRoutes.js";
import { initializeDatabase } from "./db.js";

const app = express();
const PORT = Number(process.env.PORT ?? 5005);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the API");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "Ok" });
});

app.use("/notes", noteRoutes);

async function start() {
  await initializeDatabase();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start the application:", error);
  process.exit(1);
});
