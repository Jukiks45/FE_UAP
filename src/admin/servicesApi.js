const API_URL = "http://localhost:8000/api";

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const getServices = async () => {
  const res = await fetch(`${API_URL}/services`, {
    headers: authHeader(),
  });
  return res.json();
};

export const createService = async (data) => {
  const res = await fetch(`${API_URL}/services`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateService = async (id, data) => {
  const res = await fetch(`${API_URL}/services/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteService = async (id) => {
  const res = await fetch(`${API_URL}/services/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  });
  return res.json();
};
