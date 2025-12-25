const BASE_URL = "http://localhost:8000/api";

export async function fetchAllOrders() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data orders");
  }

  return res.json();
}
