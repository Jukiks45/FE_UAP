const BASE_URL = "http://localhost:8000/api";

export async function getSnapToken(orderUuid) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/payments/${orderUuid}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil snap token");
  }

  return res.json();
}
