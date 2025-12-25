export default function WhyUs() {
  return (
    <section id="mengapa-kami" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6 border-l-4 border-primary pl-4">
            Lebih dari Sekadar Kode
          </h2>
          <p className="text-gray-700 mb-6">
            Kami menggabungkan keahlian teknis dan strategi bisnis.
          </p>
          <ul className="space-y-4">
            <li>⚡ Fokus kecepatan & SEO</li>
            <li>📱 Desain responsif</li>
          </ul>
        </div>
        <div className="hidden lg:block">
          <img
            src="/image/menapa_kami.png"
            alt="Mengapa Kami"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
