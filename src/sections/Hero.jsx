export default function Hero() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-primary-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <div className="text-center lg:text-left">
            <h1
              data-aos="fade-right"
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6"
            >
              Transformasi Digital Bisnis Anda dengan{" "}
              <span className="text-primary-dark">
                Website Profesional
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0">
              Kami merancang dan mengembangkan solusi web yang cepat, aman,
              dan dirancang khusus untuk meningkatkan konversi dan citra
              merek Anda.
            </p>

            <a
              href="#kontak"
              className="inline-flex items-center bg-primary text-white font-semibold py-3 px-8 rounded-full text-lg shadow-xl shadow-primary/50 hover:bg-primary-dark transition duration-300 transform hover:scale-105"
            >
              Mulai Proyek Anda Sekarang!
              <svg
                className="w-5 h-5 ml-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center relative">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl opacity-50 w-3/4 h-3/4 mx-auto my-auto"></div>

            <img
              src="/image/hero_section.png"
              alt="Ilustrasi Pengembangan Website"
              className="relative z-10 rounded-lg shadow-2xl transition duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
