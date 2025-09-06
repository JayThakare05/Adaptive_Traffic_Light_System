import { useEffect, useState } from "react";
import { getTrafficData } from "../services/api";
import TrafficCard from "../components/TrafficCard";

export default function LiveTraffic() {
  const [traffic, setTraffic] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await getTrafficData();
        setTraffic(data.traffic || [{ location: "Signal_1", vehicleCount: 10 }]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 flex flex-wrap">
      {traffic.map((t, i) => (
        <TrafficCard key={i} location={t.location} vehicleCount={t.vehicleCount} />
      ))}
    </div>
  );
}
