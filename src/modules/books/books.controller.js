import { Router } from "express";
import {
  after,
  afterAndSort,
  deleteBefore,
  exclude,
  getBookByTitle,
  getOldBooks,
  getScience,
  insertBook,
  insertManyBooks,
  separate,
  skipLimit,
  updateBook,
  yearInt,
} from "./books.service.js";
const router = Router();

//5.
router.post("/", async (req, res, next) => {
  const result = await insertBook(req.body);

  res.status(201).json({ message: "Done", result });
});

//6.
router.post("/batch", async (req, res, next) => {
  const result = await insertManyBooks(req.body);

  res.status(201).json({ message: "Done", result });
});

//8.
router.patch("/Future", async (req, res, next) => {
  const result = await updateBook(req.body);

  res.status(201).json({ message: "Done", result });
});

//9.

router.get("/title", async (req, res, next) => {
  const result = await getBookByTitle(req.query);

  res.status(201).json({ message: "Done", result });
});

//10.

router.get("/year", async (req, res, next) => {
  const result = await getOldBooks(req.query);

  res.status(201).json({ message: "Done", result });
});

//11 .
router.get("/genre", async (req, res, next) => {
  const result = await getScience(req.query);

  res.status(201).json({ message: "Done", result });
});

//12.
router.get("/skip-limit", async (req, res, next) => {
  const result = await skipLimit();

  res.status(201).json({ message: "Done", result });
});

//13.

router.get("/year-integer", async (req, res, next) => {
  const result = await yearInt();

  res.status(201).json({ message: "Done", result });
});

//14.
router.get("/exclude-genres", async (req, res, next) => {
  const result = await exclude();

  res.status(201).json({ message: "Done", result });
});

//15.
router.delete("/before-year", async (req, res, next) => {
  const result = await deleteBefore(req.query);

  res.status(201).json({ message: "Done", result });
});

//16.
router.get("/aggregate1", async (req, res, next) => {
  const result = await afterAndSort();

  res.status(201).json({ message: "Done", result });
});

//17.
router.get("/aggregate2", async (req, res, next) => {
  const result = await after();

  res.status(201).json({ message: "Done", result });
});

//18.
router.get("/aggregate3", async (req, res, next) => {
  const result = await separate();

  res.status(201).json({ message: "Done", result });
});
export default router;
