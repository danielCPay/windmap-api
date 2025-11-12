import { Router } from "express";
import windRoutes from "./wind-routes.js";

const router = Router();

router.use("/wind", windRoutes);

router.get("/", (req, res) => {
  res.json({ message: "🌬️ WindMap API online" });
});

export default router;
