export default function Process() {
  return (
    <section id="proses" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-16 text-gray-900">
          Proses Kerja Transparan Kami
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            "Konsultasi & Perencanaan",
            "Desain & Prototyping",
            "Pengembangan & Coding",
            "Testing & Peluncuran",
          ].map((title, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold mb-4">
                {i + 1}
              </div>
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-gray-600 text-sm">
                Proses profesional untuk hasil maksimal.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
