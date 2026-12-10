import { useState } from "react";
import { PRODUCTS, COLORWAYS, FREE_SHIPPING, SHIPPING_FEE } from "../data/products";
import { brl, productImgs } from "../utils/format";
import { criarPedido } from "../services/api";
import Shoe from "./Shoe";

function Cart({ open, onClose, cart, onQty, onRemove }) {
  const total = cart.reduce((s, i) => s + i.qty * PRODUCTS.find((p) => p.id === i.id).price, 0);
  const missing = Math.max(0, FREE_SHIPPING - total);
  const shipping = total === 0 || missing === 0 ? 0 : SHIPPING_FEE;
  const [loading, setLoading] = useState(false);
  const finalizar = async () => {
    if (!cart.length || loading) return;
    setLoading(true);
    try {
      const data = await criarPedido(cart);
      if (data.checkoutUrl) window.location.href = data.checkoutUrl;
      else alert(data.erro || "Erro ao finalizar a compra");
    } catch {
      alert("Não foi possível conectar ao servidor. O back-end está rodando?");
    }
    setLoading(false);
  };
  return (
    <>
      <div className={`overlay ${open ? "open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-label="Carrinho">
        <div className="d-head"><span>Seu carrinho</span><button className="icon-btn" onClick={onClose} aria-label="Fechar">✕</button></div>
        <div className="ship">
          {missing > 0 ? <>Faltam <b>{brl(missing)}</b> para frete grátis</> : <b>🎉 Você ganhou frete grátis!</b>}
          <div className="bar"><i style={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }} /></div>
        </div>
        <div className="items">
          {!cart.length && <p className="empty" style={{ padding: "50px 0" }}>Seu carrinho está vazio.</p>}
          {cart.map((i) => {
            const p = PRODUCTS.find((x) => x.id === i.id);
            return (
              <div className="item" key={i.key}>
                <div className="mini"><Shoe srcs={productImgs(p, i.color)} label={p.name} /></div>
                <div className="info">
                  <strong>{p.name}</strong><br />
                  <span className="sub">{COLORWAYS[i.color].name} · Tam. {i.size}</span><br />
                  <b>{brl(p.price)}</b><br />
                  <span className="qty">
                    <button onClick={() => onQty(i.key, -1)}>−</button><span>{i.qty}</span><button onClick={() => onQty(i.key, 1)}>+</button>
                  </span>
                  <button className="rm" onClick={() => onRemove(i.key)}>Remover</button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="d-foot">
          <div className="line"><span>Subtotal</span><span>{brl(total)}</span></div>
          <div className="line"><span>Frete</span><span>{shipping ? brl(shipping) : "Grátis"}</span></div>
          <div className="line t"><span>Total</span><span>{brl(total + shipping)}</span></div>
          <button className="btn" onClick={finalizar}>{loading ? "Aguarde..." : "Finalizar compra"}</button>
        </div>
      </aside>
    </>
  );
}

export default Cart;
