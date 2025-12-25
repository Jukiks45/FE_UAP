import { useEffect, useState } from "react";

const sections = [
  { id: "layanan", label: "Layanan" },
  { id: "proses", label: "Proses" },
  { id: "portfolio", label: "Portofolio" },
  { id: "testimoni", label: "Testimoni" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  const isLoggedIn = !!localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 150;

      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        if (
          scrollPos >= el.offsetTop &&
          scrollPos < el.offsetTop + el.offsetHeight
        ) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (id) =>
    id === active
      ? "text-primary font-bold border-b-2 border-primary pb-1"
      : "text-gray-700 hover:text-primary hover:border-b-2 hover:border-primary pb-1 transition";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-xl">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
        {/* Logo */}
        <a className="text-2xl font-extrabold text-primary">
          Akselerasi Digital
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium items-center">
          {sections.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={linkClass(item.id)}>
              {item.label}
            </a>
          ))}

          {!isLoggedIn ? (
            <>
              <a
                href="/login"
                className="ml-6 text-gray-700 hover:text-primary font-semibold"
              >
                Login
              </a>
              <a
                href="/register"
                className="bg-primary text-white px-5 py-2 rounded-full font-semibold hover:bg-primary-dark transition"
              >
                Register
              </a>
            </>
          ) : (
            <>
              <div className="ml-6 flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <span className="text-gray-600">
                  Halo, <b>{user.name || "User"}</b>
                </span>
              </div>

              <a
                href={user.role === "admin" ? "/admin" : "/client"}
                className="border border-primary text-primary px-4 py-2 rounded-full hover:bg-primary hover:text-white transition"
              >
                Dashboard
              </a>

              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
                className="text-red-600 font-semibold"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-800 p-2 border rounded-md"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center space-y-8 text-3xl font-bold">
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="text-gray-900 hover:text-primary"
            >
              {item.label}
            </a>
          ))}

          {!isLoggedIn ? (
            <>
              <a
                href="/login"
                onClick={() => setOpen(false)}
                className="text-primary"
              >
                Login
              </a>
              <a
                href="/register"
                onClick={() => setOpen(false)}
                className="bg-primary text-white py-3 px-8 rounded-full"
              >
                Register
              </a>
            </>
          ) : (
            <>
              <a
                href={user.role === "admin" ? "/admin" : "/client"}
                onClick={() => setOpen(false)}
                className="text-primary"
              >
                Dashboard
              </a>

              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
                className="text-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
