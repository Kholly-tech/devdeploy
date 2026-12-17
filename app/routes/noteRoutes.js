import { Router } from "express";

const router = Router();

const notes = [
  { id: 1, title: "First", body: "I am going to Lagos" },
  { id: 2, title: "Second", body: "Buy coffee at 8am" },
  { id: 3, title: "Third", body: "Visit mum at weekend" },
];

router.get("/", (req, res) => {
  return res.status(200).json({ data: notes, count: notes.length });
});

export default router;
