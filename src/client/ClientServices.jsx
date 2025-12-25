import { useEffect, useState } from "react";
import { fetchServices } from "../api/api";
import { createOrder } from "../api/orders";

export default function ClientServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleOrder = async (serviceId) => {
    try {
      const order = await createOrder(serviceId);
      alert("Order berhasil dibuat!");
      window.location.href = `/client/payment?order=${order.uuid}`;
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchServices()
      .then((data) => {
        setServices(data.data ?? data);
        setLoading(false);
      })
      .catch(() => {
        setError("Gagal memuat services");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-10">Loading...</p>;
  if (error) return <p className="p-10 text-red-600">{error}</p>;

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Pilih Layanan</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="border rounded-lg p-6 shadow bg-white"
          >
            <h3 className="text-xl font-semibold mb-2">
              {service.nama}
            </h3>
            <p className="text-gray-600 mb-4">
              {service.deskripsi}
            </p>
            <p className="font-bold text-primary mb-4">
              Rp {Number(service.harga).toLocaleString("id-ID")}
            </p>

            <button
              onClick={() => handleOrder(service.id)}
              className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
            >
              Order Sekarang
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
