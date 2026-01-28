import { Router } from "express";
import { db } from "../../DB/connection.db.js";
import {
  createBooks,
  createCappedLogs,
  insertAuthor,
} from "./collections.service.js";

const router = Router();

//1.
router.post("/books", async (req, res, next) => {
  const result = await createBooks();

  res.status(201).json({ message: "Done", result });
});

//2.
router.post("/authors", async (req, res, next) => {
  const result = await insertAuthor(req.body);

  res.status(201).json({ message: "Done", result });
});

//3.
router.post("/logs/capped", async (req, res, next) => {
  const result = await createCappedLogs();

  res.status(201).json({ message: "Done", result });
});

//4.
router.post("/books/index", async (req, res, next) => {
  const result = await createIndex();

  res.status(201).json({ message: "Done", result });
});

export default router;
