import { useState, useEffect } from "react";

export default function Analytics() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    // Example dummy analytics
    setStats([
      { signal: "Signal_1", avgVehicles: 18 },
      { signal: "Signal_2", avgVehicles: 25 }
    ]);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Traffic Analytics 📊</h2>
      <table className="min-w-full bg-white shadow-md rounded-xl">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Signal</th>
            <th className="p-2">Avg Vehicles</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((s, i) => (
            <tr key={i} className="border-b">
              <td className="p-2">{s.signal}</td>
              <td className="p-2">{s.avgVehicles}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
