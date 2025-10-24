const API_URL = "https://localhost:7254/api"; 

export async function getContatos() {
  const response = await fetch(`${API_URL}/Contato`);
  return response.json();
}

export async function addContato(contato) {
  const response = await fetch(`${API_URL}/Contato`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contato)
  });
  return response.json();
}

export async function updateContato(id, contato) {
  return fetch(`${API_URL}/Contato/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contato)
  });
}

export async function deleteContato(id) {
  return fetch(`${API_URL}/Contato/${id}`, { method: "DELETE" });
}