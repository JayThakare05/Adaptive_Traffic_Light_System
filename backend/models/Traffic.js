import mongoose from "mongoose";

const trafficSchema = new mongoose.Schema({
  location: String,
  vehicleCount: Number,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Traffic", trafficSchema);
