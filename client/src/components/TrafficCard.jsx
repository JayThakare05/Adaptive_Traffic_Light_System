export default function TrafficCard({ location, vehicleCount }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 m-2 w-64">
      <h2 className="text-lg font-semibold">{location}</h2>
      <p className="text-gray-600">Vehicles: {vehicleCount}</p>
    </div>
  );
}
