import { useState } from "react";
import { PRODUCTS, COLORWAYS } from "../data/products";
import { brl, slug, productImgs, modelSrcs } from "../utils/format";
import Shoe from "./Shoe";
import Model3D from "./Model3D";

const SHOW_SIZES = [38, 39, 40, 41, 42, 43];
const RING_R = 330;      // raio do anel (px)
const RING_STEP = 24;    // ângulo entre um tênis e outro (graus)

function Showcase({ onAdd }) {
  const N = PRODUCTS.length;
  const [pos, setPos] = useState(0);
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState(41);
  const idx = ((pos % N) + N) % N;
  const p = PRODUCTS[idx];
  const color = p.colors[Math.min(ci, p.colors.length - 1)];

  const go = (n) => { setPos((x) => x + n); setCi(0); };
  const goTo = (i) => {
    let d = i - idx;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    go(d);
  };
  const rel = (i) => {
    let d = (((i - idx) % N) + N) % N;
    if (d > N / 2) d -= N;
    return d;
  };

  return (
    <section
      className="show" tabIndex={0} style={{ "--accent": p.accent || "#ffffff" }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <div className="show-bg">NIKE</div>
      <div className="show-rb" style={{ top: "34%" }} />
      <div className="show-rb" style={{ top: "46%", left: "36%", width: "40%" }} />
      <div className="show-rb" style={{ top: "58%", left: "42%", width: "34%" }} />

      <div className="container show-grid">
        <div className="show-info">
          <h1 key={p.id}>{p.name}</h1>
          <div className="show-price">{brl(p.price)}</div>

          <div className="show-label">Cores</div>
          <div className="show-colors">
            {p.colors.map((k, i) => (
              <button key={k} className={`sc ${i === ci ? "on" : ""}`} style={{ background: COLORWAYS[k].upper }} onClick={() => setCi(i)} aria-label={COLORWAYS[k].name} />
            ))}
          </div>

          <div className="show-label">Tamanho</div>
          <div className="show-sizes">
            {SHOW_SIZES.map((n) => (
              <button key={n} className={`ss ${n === size ? "on" : ""}`} onClick={() => setSize(n)}>{n}</button>
            ))}
          </div>

          <button className="show-buy" onClick={() => onAdd(p.id, color, size)}>Comprar</button>
        </div>

        <div className="show-hero">
          <Model3D
            key={p.id}
            srcs={modelSrcs(p)}
            variant={COLORWAYS[color].variant}
            className="show-3d"
            fallback={<Shoe className="show-shoe" srcs={productImgs(p, color)} label={`Adicione o modelo: public/models/${slug(p.name)}.glb`} />}
          />
        </div>

        <div />

        <div className="show-ring">
          <div className="show-circle" />
          {PRODUCTS.map((it, i) => {
            const d = rel(i);
            const vis = Math.abs(d) <= 3;
            const a = (d * RING_STEP * Math.PI) / 180;
            return (
              <button
                key={it.id}
                className={`show-t ${d === 0 ? "on" : ""}`}
                style={{
                  left: -RING_R * Math.cos(a),
                  top: RING_R * Math.sin(a),
                  opacity: vis ? (d === 0 ? 1 : 0.8 - Math.abs(d) * 0.14) : 0,
                  pointerEvents: vis ? "auto" : "none",
                  transform: `rotate(${d * RING_STEP * 0.6}deg) scale(${d === 0 ? 1.25 : 1})`,
                }}
                onClick={() => goTo(i)}
                aria-label={it.name}
              >
                <Model3D
                  srcs={modelSrcs(it)}
                  variant={COLORWAYS[it.colors[0]].variant}
                  interactive={false}
                  rotate={d === 0}
                  fallback={<Shoe srcs={productImgs(it, it.colors[0])} label={it.name} />}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="show-row">
        {PRODUCTS.map((it, i) => (
          <button key={it.id} className={`show-r ${i === idx ? "on" : ""}`} onClick={() => goTo(i)} aria-label={it.name}>
            <Model3D
              srcs={modelSrcs(it)}
              variant={COLORWAYS[it.colors[0]].variant}
              interactive={false}
              fallback={<Shoe srcs={productImgs(it, it.colors[0])} label={it.name} />}
            />
          </button>
        ))}
      </div>

      <div className="show-nav">
        <button onClick={() => go(-1)} aria-label="Anterior">↺</button>
        <button onClick={() => go(1)} aria-label="Próximo">↻</button>
      </div>
    </section>
  );
}

export default Showcase;
