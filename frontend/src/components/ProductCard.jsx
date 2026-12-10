import { useState } from "react";
import { SIZES, COLORWAYS } from "../data/products";
import { brl, productImgs } from "../utils/format";
import Shoe from "./Shoe";

function ProductCard({ p, fav, onFav, onAdd }) {
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState(41);
  const color = p.colors[ci];
  return (
    <article className="card">
      <div className="thumb">
        {p.tag && <span className="tag">{p.tag}</span>}
        <button className={`fav ${fav ? "on" : ""}`} onClick={() => onFav(p.id)} aria-label="Favoritar">{fav ? "♥" : "♡"}</button>
        <Shoe srcs={productImgs(p, color)} label={p.name} />
      </div>
      <div className="body">
        <h3>{p.name}</h3>
        <span className="sub">Tênis {p.cat} · {COLORWAYS[color].name}</span>
        <div className="swatches">
          {p.colors.map((k, i) => (
            <button key={k} aria-label={COLORWAYS[k].name} className={`sw ${i === ci ? "on" : ""}`} style={{ background: COLORWAYS[k].upper }} onClick={() => setCi(i)} />
          ))}
        </div>
        <div className="row">
          <span className="price">{brl(p.price)}</span>
          {p.old && <span className="old">{brl(p.old)}</span>}
        </div>
        <span className="pay">ou 6x de {brl(p.price / 6)}</span>
        <div className="buy">
          <select className="sel" value={size} onChange={(e) => setSize(+e.target.value)} aria-label="Tamanho">
            {SIZES.map((s) => <option key={s} value={s}>Tam. {s}</option>)}
          </select>
          <button className="btn sm" onClick={() => onAdd(p.id, color, size)}>Adicionar</button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
