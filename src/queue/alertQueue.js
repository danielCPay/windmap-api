// src/queue/alertQueue.js

/**
 * Cola simple en memoria para evitar duplicación de alertas.
 * Más adelante se puede reemplazar con Redis o una DB.
 */

let alertQueue = new Map(); // clave = alert.id, valor = alerta completa

export const initQueue = () => {
  if (!alertQueue) alertQueue = new Map();
  console.log("🧠 Cola de alertas inicializada");
};

/**
 * Encola nuevas alertas y evita duplicados.
 * @param {Array} alerts - Lista de alertas filtradas
 */
export const enqueueAlerts = (alerts) => {
  if (!Array.isArray(alerts)) return;

  alerts.forEach((alert) => {
    if (!alertQueue.has(alert.id)) {
      alertQueue.set(alert.id, { ...alert, createdAt: new Date() });
      console.log(`🆕 Alerta agregada a la cola: ${alert.event} (${alert.id})`);
    } else {
      console.log(`⚠️ Alerta duplicada ignorada: ${alert.id}`);
    }
  });

  console.log(`📦 Cola actual: ${alertQueue.size} alertas`);
};

/**
 * Retorna todas las alertas encoladas
 */
export const getQueuedAlerts = () => Array.from(alertQueue.values());

/**
 * Limpia la cola (solo para mantenimiento)
 */
export const clearQueue = () => {
  alertQueue.clear();
  console.log("🧹 Cola de alertas limpiada");
};
