import ClientServices from "./ClientServices";
import ClientOrders from "./ClientOrders";
import { getUser, logout } from "../utils/auth";

export default function ClientDashboard() {
  const user = getUser();

  if (!user || user.role !== "client") {
    window.location.href = "/login";
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow px-10 py-4 flex justify-between">
        <h1 className="font-bold text-xl">Client Dashboard</h1>
        <button
          onClick={logout}
          className="text-red-600 font-semibold"
        >
          Logout
        </button>
      </header>

      <ClientServices />
      <ClientOrders />
    </div>
  );
}
