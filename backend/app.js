import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Sample routes
import trafficRoutes from "./routes/traffic.js";
import signalRoutes from "./routes/signals.js";

app.use("/api/traffic", trafficRoutes);
app.use("/api/signals", signalRoutes);

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
