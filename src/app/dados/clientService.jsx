async function request(path, options) {
  const response = await fetch(path, options);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || 'Não foi possível concluir a operação.');
  }

  return payload;
}

const jsonOptions = (method, cliente) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(cliente),
});

export const clientService = () => request('/api/clientes');
export const criarCliente = (cliente) => request('/api/clientes', jsonOptions('POST', cliente));
export const atualizarCliente = (id, cliente) =>
  request(`/api/clientes/${id}`, jsonOptions('PUT', cliente));
export const removerCliente = (id) => request(`/api/clientes/${id}`, { method: 'DELETE' });
