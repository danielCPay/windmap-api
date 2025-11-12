import dotenv from "dotenv";
import app from "./src/app.js";
import "./src/jobs/wind.cron.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
