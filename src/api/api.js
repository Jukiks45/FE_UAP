const BASE_URL = "http://localhost:8000/api";

export async function fetchServices() {
  const res = await fetch(`${BASE_URL}/services`);
  if (!res.ok) {
    throw new Error("Gagal mengambil data services");
  }
  return res.json();
}

export async function fetchProyek() {
  const res = await fetch(`${BASE_URL}/proyek`);
  if (!res.ok) {
    throw new Error("Gagal mengambil data proyek");
  }
  return res.json();
}
