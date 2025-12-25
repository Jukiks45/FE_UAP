export default function Stats() {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          ["35+", "Proyek"],
          ["98%", "Kepuasan"],
          ["48H", "Respon"],
          ["2018", "Berdiri"],
        ].map(([value, label], i) => (
          <div key={i}>
            <p className="text-5xl font-bold text-primary">{value}</p>
            <p className="text-gray-300">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
