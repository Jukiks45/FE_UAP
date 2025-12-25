import { useState } from "react";
import { getUser, logout } from "../utils/auth";
import AdminOrders from "./AdminOrders";
import Services from "./Services";

export default function AdminDashboard() {
  const user = getUser();
  const [activeTab, setActiveTab] = useState("orders");

  if (!user || user.role !== "admin") {
    window.location.href = "/login";
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow px-10 py-4 flex justify-between">
        <h1 className="font-bold text-xl">
          Admin Dashboard
        </h1>
        <button
          onClick={logout}
          className="text-red-600 font-semibold"
        >
          Logout
        </button>
      </header>

      <nav className="bg-white border-b px-10 py-2">
        <button
          className={`px-4 py-2 mr-4 ${activeTab === "orders" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"}`}
          onClick={() => setActiveTab("orders")}
        >
          Orders
        </button>
        <button
          className={`px-4 py-2 ${activeTab === "services" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"}`}
          onClick={() => setActiveTab("services")}
        >
          Services
        </button>
      </nav>

      {activeTab === "orders" && <AdminOrders />}
      {activeTab === "services" && <Services />}
    </div>
  );
}
