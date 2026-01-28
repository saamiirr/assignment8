import { Router } from "express";
import { insertLog } from "./logs.service.js";
const router = Router();

//7.
router.post("/", async (req, res, next) => {
  const result = await insertLog(req.body);

  res.status(201).json({ message: "Done", result });
});
export default router;
