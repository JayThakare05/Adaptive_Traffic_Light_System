import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">🚦 Traffic Management</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/live" className="hover:text-yellow-400">Live Traffic</Link>
        <Link to="/analytics" className="hover:text-yellow-400">Analytics</Link>
      </div>
    </nav>
  );
}
