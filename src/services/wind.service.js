import axios from "axios";
import { extractWindSpeeds } from "../utils/regex.helpers.js";
// import { enqueueAlerts } from "../queue/alertQueue.js";

/**
 * Obtiene las coordenadas desde la URL de zona (affectedZone)
 */
const fetchZoneCoordinates = async (zoneUrl) => {
  try {
    const { data } = await axios.get(zoneUrl);
    return data.geometry?.coordinates ?? null;
  } catch (error) {
    console.warn(`⚠️ No se pudo obtener coordenadas de zona: ${zoneUrl}`);
    return null;
  }
};

/**
 * Obtiene las alertas activas de viento filtradas por velocidad >45 MPH
 * y agrega coordenadas de cada zona afectada.
 */
export const fetchWindAlerts = async () => {
  const state = process.env.STATE || "CA";
  const url = `https://api.weather.gov/alerts/active?area=${state}`;

  const { data } = await axios.get(url);

  // 1️⃣ Filtrar alertas que contengan "Wind" y tengan >45 MPH
  const windAlerts = data.features.filter(
    (alert) =>
      alert.properties?.event?.toLowerCase().includes("wind") &&
      extractWindSpeeds(alert.properties.description).max >= 45
  );

  const results = [];

  // 2️⃣ Procesar cada alerta
  for (const alert of windAlerts) {
    const affectedZones = alert.properties.affectedZones ?? [];

    // 3️⃣ Obtener coordenadas de cada zona (pueden ser varias)
    const coordinatesList = [];
    for (const zoneUrl of affectedZones) {
      const coords = await fetchZoneCoordinates(zoneUrl);
      if (coords) coordinatesList.push(coords);
    }

    // 4️⃣ Agregar al resultado final
    results.push({
      id: alert.id,
      event: alert.properties.event,
      headline: alert.properties.headline,
      description: alert.properties.description,
      maxWind: extractWindSpeeds(alert.properties.description).max,
      coordinates: coordinatesList, // ← lista de todas las coordenadas combinadas
      affectedZones,
      sent: alert.properties.sent,
    });
  }

  // 5️⃣ Encolar para evitar duplicación
//   enqueueAlerts(results);

  return results;
};
