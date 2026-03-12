import express from "express";
import { createDPR, getDPRs } from "../controllers/dpr.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();

// Routes
router.post("/:id/dpr", verifyToken, createDPR);
router.get("/:id/dpr", verifyToken, getDPRs);


export default router;