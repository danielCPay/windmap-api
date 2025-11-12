import { Router } from "express";
import { getWindAlerts } from "../controllers/wind.controller.js";

const router = Router();

// Endpoint principal
router.get("/alerts", getWindAlerts);

export default router;
