export default function Testimoni() {
  const data = [
    {
      nama: "Budi Santoso",
      jabatan: "CEO Startup Digital",
      kutipan:
        "Website yang dibuat sangat profesional dan meningkatkan kepercayaan klien kami.",
    },
    {
      nama: "Siti Rahma",
      jabatan: "Marketing Manager",
      kutipan:
        "Proses cepat, komunikasi lancar, dan hasilnya di atas ekspektasi.",
    },
  ];

  return (
    <section
      id="testimoni"
      className="py-16 md:py-24 bg-primary-light"
      data-aos="fade-in"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-900">
          Apa Kata Klien Kami?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-xl shadow-2xl border-t-4 border-primary"
              data-aos="zoom-in"
              data-aos-delay={i * 150}
            >
              <p className="text-gray-700 text-lg italic mb-6">
                "{item.kutipan}"
              </p>
              <div className="font-semibold text-primary-dark">
                - {item.nama}, {item.jabatan}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
