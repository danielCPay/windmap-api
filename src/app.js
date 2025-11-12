import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config/env.js";
import routes from "./routes/index-routes.js";
import windRoutes from "./routes/wind-routes.js";

// 🔹 Nuevas importaciones
import { initQueue } from "./queue/alertQueue.js";
import { startWindAlertJob } from "./jobs/wind.cron.js";

const app = express();

// Middlewares base
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Rutas
app.use("/api", routes);
app.use("/api/wind", windRoutes);

// 🧠 Inicializar la cola en memoria
initQueue();

// ⏰ Iniciar el cron job (cada 1 min para pruebas)
startWindAlertJob();

// Servidor
app.listen(config.port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${config.port}`);
});
