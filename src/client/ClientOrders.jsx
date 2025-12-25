import { useEffect, useState } from "react";
import { fetchMyOrders } from "../api/clientOrders";

export default function ClientOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders()
      .then((res) => {
        setOrders(res.data ?? res);
        setLoading(false);
      })
      .catch(() => {
        alert("Gagal memuat order");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-6">Loading orders...</p>;
  }

  if (orders.length === 0) {
    return <p className="p-6">Belum ada order.</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">
        Riwayat Order
      </h2>

      <table className="w-full border bg-white">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Service</th>
            <th className="border p-2">Harga</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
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
              <td className="border p-2">
                {order.status === "pending" ? (
                  <button
                    onClick={() =>
                      window.location.href =
                        `/client/payment?order=${order.uuid}`
                    }
                    className="bg-primary text-white px-3 py-1 rounded"
                  >
                    Bayar
                  </button>
                ) : (
                  <span className="text-green-600">
                    Lunas
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
