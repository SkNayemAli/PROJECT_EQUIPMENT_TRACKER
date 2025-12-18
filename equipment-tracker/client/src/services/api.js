const BASE_URL = "http://localhost:5000/api/equipment";

export const getEquipment = () => fetch(BASE_URL).then(res => res.json());

export const addEquipment = data =>
  fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const updateEquipment = (id, data) =>
  fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const deleteEquipment = id =>
  fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
