// src/jobs/wind.cron.js
import cron from "node-cron";
import { fetchWindAlerts } from "../services/wind.service.js";
import { enqueueAlerts } from "../queue/alertQueue.js";

export const startWindAlertJob = () => {
  // Para pruebas, ejecuta cada minuto
  cron.schedule("* * * * *", async () => {
    console.log("⏰ Verificando alertas de viento...");
    try {
      const alerts = await fetchWindAlerts();
      if (alerts.length) {
        console.log(`💨 ${alerts.length} alertas fuertes encontradas.`);
        enqueueAlerts(alerts);
      } else {
        console.log("✅ No hay alertas fuertes de viento por ahora.");
      }
    } catch (error) {
      console.error("❌ Error en cron de alertas:", error.message);
    }
  });

  console.log("🕒 Cron job de alertas de viento iniciado (cada 1 min para pruebas)");
};
