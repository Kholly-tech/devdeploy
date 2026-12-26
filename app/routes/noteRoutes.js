import { Router } from "express";

export function createNoteRouter(pool) {
  const router = Router();

  router.get("/", async (req, res) => {
    const { rows } = await pool.query(
      "SELECT id, title, body FROM notes ORDER BY id ASC",
    );
    return res.status(200).json({ data: rows, count: rows.length });
  });

  router.post("/", async (req, res) => {
    const { title, body } = req.body ?? {};
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof body !== "string" ||
      !body.trim()
    ) {
      return res.status(400).json({ error: "title and body are required" });
    }

    const { rows } = await pool.query(
      "INSERT INTO notes (title, body) VALUES ($1, $2) RETURNING id, title, body",
      [title.trim(), body.trim()],
    );
    return res.status(201).json({ data: rows[0] });
  });

  return router;
}
