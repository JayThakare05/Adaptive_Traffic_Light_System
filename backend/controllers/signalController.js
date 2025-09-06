import Signal from "../models/Signal.js";

// Fetch all signals
export const getSignals = async (req, res) => {
  try {
    const signals = await Signal.find();
    res.json({ signals });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update signal timings
export const updateSignal = async (req, res) => {
  try {
    const { location, green_time, red_time } = req.body;
    let signal = await Signal.findOne({ location });

    if (!signal) {
      signal = new Signal({ location, green_time, red_time });
    } else {
      signal.green_time = green_time;
      signal.red_time = red_time;
    }

    await signal.save();
    res.json({ message: "Signal updated successfully", signal });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
