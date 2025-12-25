const BASE_URL = "http://localhost:8000/api";

export async function fetchMyOrders() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/my-orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil riwayat order");
  }

  return res.json();
}
