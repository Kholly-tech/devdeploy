import express from "express";
import { pool } from "./db.js";
import { createNoteRouter } from "./routes/noteRoutes.js";

export function createApp(databasePool = pool) {
  const app = express();

  app.use(express.json());

  app.get("/", (req, res) => {
    res.send("Welcome to the API");
  });

  app.get("/health", (req, res) => {
    res.status(200).json({ status: "Ok" });
  });

  app.use("/notes", createNoteRouter(databasePool));

  return app;
}
