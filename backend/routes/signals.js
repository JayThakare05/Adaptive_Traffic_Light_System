import express from "express";
const router = express.Router();

import { getSignals, updateSignal } from "../controllers/signalController.js";

// Get all signals
router.get("/", getSignals);

// Update a signal timing (green/red)
router.post("/update", updateSignal);

export default router;
