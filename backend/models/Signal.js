import mongoose from "mongoose";

const signalSchema = new mongoose.Schema({
  location: { type: String, required: true, unique: true },
  green_time: { type: Number, default: 30 },  // seconds
  red_time: { type: Number, default: 30 },    // seconds
  last_updated: { type: Date, default: Date.now }
});

export default mongoose.model("Signal", signalSchema);
