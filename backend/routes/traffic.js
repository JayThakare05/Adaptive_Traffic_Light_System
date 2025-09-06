import express from "express";
const router = express.Router();

// Controller import
import { getTrafficData } from "../controllers/trafficController.js";

router.get("/", getTrafficData);

export default router;
