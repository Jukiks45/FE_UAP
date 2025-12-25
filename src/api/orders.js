const BASE_URL = "http://localhost:8000/api";

export async function createOrder(serviceId) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      service_id: serviceId,
    }),
  });

  if (!res.ok) {
    throw new Error("Gagal membuat order");
  }

  return res.json();
}
