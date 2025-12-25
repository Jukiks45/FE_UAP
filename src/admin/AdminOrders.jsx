import { useEffect, useState } from "react";
import { fetchAllOrders } from "../api/adminOrders";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllOrders()
      .then((res) => {
        setOrders(res.data ?? res);
        setLoading(false);
      })
      .catch(() => {
        alert("Gagal memuat orders");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-10">Loading orders...</p>;

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">
        Daftar Orders
      </h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Order UUID</th>
            <th className="border p-2">Client</th>
            <th className="border p-2">Service</th>
            <th className="border p-2">Harga</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="border p-2 text-xs">
                {order.uuid}
              </td>
              <td className="border p-2">
                {order.user?.name}
              </td>
              <td className="border p-2">
                {order.service?.nama}
              </td>
              <td className="border p-2">
                Rp{" "}
                {Number(order.service?.harga)
                  .toLocaleString("id-ID")}
              </td>
              <td className="border p-2 font-semibold">
                {order.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
