const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333";

// Envia o carrinho ao back-end, que recalcula os preços e cria o pagamento no Mercado Pago.
export async function criarPedido(cart) {
  const res = await fetch(`${API_URL}/api/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ itens: cart.map(({ id, color, size, qty }) => ({ id, color, size, qty })) }),
  });
  return res.json();
}
