// Leitura e escrita segura no localStorage (não quebra se o navegador bloquear).
export function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // sem acesso ao localStorage: o carrinho só não é lembrado entre visitas
  }
}
