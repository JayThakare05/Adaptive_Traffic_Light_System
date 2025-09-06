import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Example API calls
export const getTrafficData = () => API.get("/traffic");
export const getSignalData = () => API.get("/signals");
