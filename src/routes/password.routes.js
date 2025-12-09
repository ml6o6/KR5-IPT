import { Router } from "express";

import validatePasswordConfig from "../middlewares/validatePasswordConfig.js";
import {
  generateViaGet,
  generateViaPost,
  getHistory,
  getById,
  deleteById,
  clearHistory,
} from "../controllers/password.controller.js";

const router = Router();

router.get("/generate", validatePasswordConfig, generateViaGet);

router.post("/generate", validatePasswordConfig, generateViaPost);

router.get("/", getHistory);

router.get("/:id", getById);

router.delete("/:id", deleteById);

router.delete("/", clearHistory);

export default router;
