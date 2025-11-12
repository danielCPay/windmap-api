import { fetchWindAlerts } from "../services/wind.service.js";

export const getWindAlerts = async (req, res) => {
  try {
    const alerts = await fetchWindAlerts();
    res.json(alerts);
  } catch (error) {
    console.error("❌ Error fetching alerts:", error.message);
    res.status(500).json({ error: "Error fetching alerts" });
  }
};
