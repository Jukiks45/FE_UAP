import { useEffect, useState } from "react";
import { fetchProyek } from "../api/api";

export default function Portfolio() {
  const [proyek, setProyek] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProyek()
      .then((data) => {
        setProyek(data.data ?? data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Gagal memuat portofolio");
        setLoading(false);
      });
  }, []);

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Studi Kasus & Portofolio Pilihan
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
          Lihat hasil yang telah kami capai untuk klien kami.
        </p>

        {/* LOADING */}
        {loading && <p className="text-gray-500">Memuat portofolio...</p>}

        {/* ERROR */}
        {error && <p className="text-red-600 font-semibold">{error}</p>}

        {/* DATA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {proyek.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition"
            >
              <img
                src={`http://localhost:8000${item.imageUrl}`}
                alt={item.judulProyek}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 text-left">
                <h4 className="text-xl font-semibold text-gray-900 mb-1">
                  {item.judulProyek}
                </h4>
                <span className="inline-block text-sm font-medium bg-primary-light text-primary px-2 py-1 rounded-full">
                  {item.kategori}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
