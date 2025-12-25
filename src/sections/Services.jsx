import { useEffect, useState } from "react";
import { fetchServices } from "../api/api";

export default function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchServices()
            .then((data) => {
                setServices(data.data ?? data); // antisipasi paginate / non-paginate
                setLoading(false);
            })
            .catch(() => {
                setError("Gagal memuat layanan");
                setLoading(false);
            });
    }, []);

    return (
        <section id="layanan" className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-16">
                    Layanan Terbaik Kami
                </h2>

                {/* LOADING */}
                {loading && (
                    <p className="text-gray-500">Memuat layanan...</p>
                )}

                {/* ERROR */}
                {error && (
                    <p className="text-red-600 font-semibold">{error}</p>
                )}

                {/* DATA */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="p-8 rounded-xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border-t-4 border-primary text-center"
                        >
                            <h3 className="text-xl font-bold mb-3 text-gray-900">
                                {service.nama}
                            </h3>
                            <p className="text-gray-600 mb-4">
                                {service.deskripsi}
                            </p>
                            <p className="text-primary font-semibold text-lg">
                                Rp {Number(service.harga).toLocaleString("id-ID")}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
