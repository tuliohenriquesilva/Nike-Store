import { StrictMode, useState, useEffect, useMemo, useId } from "react";
import { createRoot } from "react-dom/client";

/* =====================================================================
   CSS (embutido: basta colar este arquivo em src/main.jsx)
   ===================================================================== */
const css = `
:root{
  --bg:#ffffff; --surface:#f5f5f5; --surface-2:#e8e8e8; --border:#dcdcdc;
  --text:#111111; --muted:#707070; --btn-bg:#111111; --btn-text:#ffffff;
  --shadow:0 10px 30px rgba(0,0,0,.10); color-scheme:light;
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){
    --bg:#0e0e0e; --surface:#1a1a1a; --surface-2:#262626; --border:#333;
    --text:#f5f5f5; --muted:#9a9a9a; --btn-bg:#ffffff; --btn-text:#111111;
    --shadow:0 10px 30px rgba(0,0,0,.5); color-scheme:dark;
  }
}
:root[data-theme="dark"]{
  --bg:#0e0e0e; --surface:#1a1a1a; --surface-2:#262626; --border:#333;
  --text:#f5f5f5; --muted:#9a9a9a; --btn-bg:#ffffff; --btn-text:#111111;
  --shadow:0 10px 30px rgba(0,0,0,.5); color-scheme:dark;
}
html{scroll-behavior:smooth}
*{box-sizing:border-box;margin:0}
body{display:block;background:var(--bg);color:var(--text);font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;line-height:1.5;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button,select,input{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none}
.container{max-width:1280px;margin:0 auto;padding:0 24px}

/* topo */
.promo{background:var(--btn-bg);color:var(--btn-text);text-align:center;font-size:.78rem;padding:9px 12px;letter-spacing:.3px}
header{position:sticky;top:0;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);z-index:20}
.nav{display:flex;align-items:center;gap:20px;height:68px}
.logo{font-weight:900;font-size:1.7rem;letter-spacing:-1.5px;font-style:italic}
.menu{display:flex;gap:26px;font-weight:600;font-size:.92rem;margin-right:auto;margin-left:12px}
.menu a{padding:6px 0;border-bottom:2px solid transparent}
.menu a:hover{border-color:var(--text)}
.search{display:flex;align-items:center;background:var(--surface);border-radius:999px;padding:0 16px;height:42px;width:240px}
.search input{border:0;background:none;outline:0;width:100%;font-size:.9rem}
.search input::placeholder{color:var(--muted)}
.icon-btn{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;position:relative;font-size:1.15rem;flex:none}
.icon-btn:hover{background:var(--surface)}
.badge{position:absolute;top:2px;right:0;background:var(--btn-bg);color:var(--btn-text);font-size:.65rem;font-weight:700;min-width:18px;height:18px;border-radius:9px;display:grid;place-items:center}
.burger{display:none}

/* hero */
.hero{background:var(--surface);position:relative;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.05fr 1fr;align-items:center;gap:24px;min-height:620px;padding-top:40px;padding-bottom:40px}
.eyebrow{display:inline-block;background:var(--btn-bg);color:var(--btn-text);font-size:.72rem;font-weight:700;letter-spacing:1px;padding:6px 14px;border-radius:999px;margin-bottom:20px}
.hero h1{font-size:clamp(3rem,8vw,6.2rem);line-height:.92;font-weight:900;letter-spacing:-3px;text-transform:uppercase}
.hero p{color:var(--muted);font-size:1.05rem;margin:22px 0 30px;max-width:440px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--btn-bg);color:var(--btn-text);padding:15px 32px;border-radius:999px;font-weight:700;font-size:.95rem;transition:transform .15s,opacity .15s}
.btn:hover{opacity:.85;transform:translateY(-1px)}
.btn.ghost{background:transparent;color:var(--text);border:1.5px solid var(--text)}
.btn.sm{padding:11px 18px;font-size:.85rem;flex:1}
.stats{display:flex;gap:36px;margin-top:44px}
.stats b{display:block;font-size:1.6rem;font-weight:900}
.stats span{color:var(--muted);font-size:.8rem}
.hero-stage{position:relative;display:grid;place-items:center;padding-bottom:40px}
.hero-bg{position:absolute;font-weight:900;font-size:clamp(9rem,22vw,20rem);letter-spacing:-12px;color:var(--surface-2);line-height:1;user-select:none}
.hero-shoe{position:relative;width:112%;max-width:680px;transform:rotate(-14deg);filter:drop-shadow(0 30px 28px rgba(0,0,0,.28));transition:transform .5s}
.hero-stage:hover .hero-shoe{transform:rotate(-8deg) scale(1.04)}
.dots{position:absolute;bottom:0;display:flex;gap:10px;align-items:center;background:var(--bg);padding:8px 14px;border-radius:999px;box-shadow:var(--shadow);font-size:.78rem;font-weight:600}
.dot{width:22px;height:22px;border-radius:50%;border:2px solid var(--border);outline-offset:2px}
.dot.on{outline:2px solid var(--text)}

/* marquee */
.strip{background:var(--btn-bg);color:var(--btn-text);overflow:hidden;white-space:nowrap;padding:16px 0}
.strip div{display:inline-block;animation:slide 40s linear infinite;font-weight:800;letter-spacing:3px;font-size:.95rem}
.strip span{margin:0 28px}
@keyframes slide{to{transform:translateX(-50%)}}

/* seções */
.pad{padding:80px 0}
.head{display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap;margin-bottom:32px}
.head h2{font-size:clamp(1.7rem,3.5vw,2.4rem);font-weight:900;text-transform:uppercase;letter-spacing:-1px;line-height:1}
.head p{color:var(--muted);margin-top:8px}
.tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.chip{border:1.5px solid var(--border);border-radius:999px;padding:9px 20px;font-size:.85rem;font-weight:600;transition:.15s}
.chip.on,.chip:hover{background:var(--btn-bg);color:var(--btn-text);border-color:var(--btn-bg)}
.sel{border:1.5px solid var(--border);background:var(--bg);border-radius:999px;padding:9px 16px;font-size:.85rem;font-weight:600}

.cats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.cat{background:var(--surface);border-radius:20px;padding:28px;min-height:340px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;transition:transform .25s,box-shadow .25s}
.cat:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.cat h3{font-size:1.7rem;font-weight:900;text-transform:uppercase;letter-spacing:-1px}
.cat small{color:var(--muted);display:block;font-size:.88rem}
.cat svg,.cat img{width:105%;transform:rotate(-10deg) translateX(-4%);align-self:center;filter:drop-shadow(0 14px 12px rgba(0,0,0,.18))}
.cat .go{font-weight:700;font-size:.85rem}

.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:28px 22px}
.card{display:flex;flex-direction:column}
.thumb{background:var(--surface);border-radius:18px;aspect-ratio:1/1;display:grid;place-items:center;position:relative;overflow:hidden}
.thumb svg,.thumb img{width:92%;object-fit:contain;transition:transform .35s;filter:drop-shadow(0 14px 12px rgba(0,0,0,.18))}
.card:hover .thumb svg,.card:hover .thumb img{transform:scale(1.07) rotate(-5deg)}
.tag{position:absolute;top:14px;left:14px;background:var(--bg);font-size:.7rem;font-weight:800;padding:5px 11px;border-radius:999px;letter-spacing:.4px}
.fav{position:absolute;top:10px;right:10px;width:38px;height:38px;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-size:1.05rem;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.fav.on{color:#d11}
.body{padding-top:14px;display:flex;flex-direction:column;gap:3px;flex:1}
.body h3{font-size:1rem;font-weight:700}
.sub{color:var(--muted);font-size:.85rem}
.swatches{display:flex;gap:9px;margin:8px 0 4px}
.sw{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--border)}
.sw.on{outline:1.5px solid var(--text);outline-offset:2px}
.row{display:flex;align-items:baseline;gap:8px;margin:4px 0 2px}
.price{font-weight:800}
.old{color:var(--muted);text-decoration:line-through;font-size:.85rem}
.pay{color:var(--muted);font-size:.78rem}
.buy{display:flex;gap:8px;margin-top:12px}
.buy select{border:1.5px solid var(--border);background:var(--bg);border-radius:999px;padding:0 10px;font-size:.82rem;font-weight:600}
.empty{color:var(--muted);text-align:center;padding:60px 0;grid-column:1/-1}

/* banner escuro */
.banner{background:#111;color:#fff;border-radius:28px;display:grid;grid-template-columns:1fr 1fr;align-items:center;overflow:hidden;padding:20px 20px 20px 56px;gap:20px;min-height:420px}
.banner h2{font-size:clamp(2rem,4.5vw,3.6rem);font-weight:900;text-transform:uppercase;letter-spacing:-2px;line-height:.95}
.banner p{color:#aaa;margin:16px 0 26px;max-width:380px}
.banner .btn{background:#fff;color:#111}
.banner svg,.banner img{width:115%;transform:rotate(-12deg);filter:drop-shadow(0 26px 24px rgba(0,0,0,.6))}

/* benefícios */
.perks{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.perk{border:1.5px solid var(--border);border-radius:18px;padding:26px}
.perk i{font-style:normal;font-size:1.6rem}
.perk h4{margin:10px 0 4px}
.perk p{color:var(--muted);font-size:.88rem}

/* newsletter + rodapé */
.news{background:var(--surface);text-align:center}
.news h2{font-size:clamp(1.7rem,3.5vw,2.4rem);font-weight:900;text-transform:uppercase;letter-spacing:-1px}
.news p{color:var(--muted);margin:10px 0 24px}
.news form{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.news input{padding:15px 22px;border-radius:999px;border:1.5px solid var(--border);background:var(--bg);min-width:290px;outline:0}
footer{background:#111;color:#fff;padding:64px 0 28px;font-size:.9rem}
.foot{display:grid;grid-template-columns:1.4fr repeat(4,1fr);gap:32px}
.foot h4{text-transform:uppercase;font-size:.78rem;letter-spacing:1px;margin-bottom:14px}
.foot a{display:block;color:#a5a5a5;padding:4px 0}
.foot a:hover{color:#fff}
.foot .logo{color:#fff;display:block;margin-bottom:12px}
.foot p{color:#a5a5a5;max-width:260px}
.copy{border-top:1px solid #2c2c2c;margin-top:40px;padding-top:20px;color:#808080;font-size:.8rem;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}

/* carrinho */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:.25s;z-index:40}
.overlay.open{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;height:100%;width:min(430px,100%);background:var(--bg);z-index:41;transform:translateX(100%);transition:.3s;display:flex;flex-direction:column}
.drawer.open{transform:none}
.d-head{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid var(--border);font-weight:900;text-transform:uppercase}
.ship{padding:16px 24px;background:var(--surface);font-size:.82rem}
.bar{height:6px;background:var(--surface-2);border-radius:3px;margin-top:8px;overflow:hidden}
.bar i{display:block;height:100%;background:var(--btn-bg);transition:width .3s}
.items{flex:1;overflow:auto;padding:8px 24px}
.item{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid var(--border)}
.mini{width:88px;height:88px;background:var(--surface);border-radius:12px;display:grid;place-items:center;flex:none}
.mini svg,.mini img{object-fit:contain;width:92%}
.info{flex:1;font-size:.88rem}
.info strong{font-size:.95rem}
.qty{display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--border);border-radius:999px;margin-top:8px}
.qty button{width:30px;height:30px;font-size:1rem}
.qty span{min-width:18px;text-align:center;font-weight:700}
.rm{color:var(--muted);font-size:.78rem;text-decoration:underline;margin-left:10px}
.d-foot{padding:20px 24px;border-top:1px solid var(--border)}
.line{display:flex;justify-content:space-between;margin-bottom:8px;font-size:.9rem;color:var(--muted)}
.line.t{color:var(--text);font-weight:900;font-size:1.1rem;margin-bottom:14px}
.d-foot .btn{width:100%}

@media(max-width:1000px){
  .hero-grid,.banner{grid-template-columns:1fr}
  .banner{padding:36px 28px 0}
  .grid{grid-template-columns:repeat(2,1fr)}
  .cats{grid-template-columns:1fr}
  .perks{grid-template-columns:repeat(2,1fr)}
  .foot{grid-template-columns:repeat(2,1fr)}
  .menu{display:none}
  .menu.open{display:flex;flex-direction:column;position:absolute;top:68px;left:0;right:0;background:var(--bg);padding:20px 24px;border-bottom:1px solid var(--border);gap:14px;margin:0}
  .burger{display:grid}
  .search{width:160px;margin-left:auto}
}
@media(max-width:560px){
  .search{display:none}
  .nav{gap:4px}
  .logo{margin-right:auto}
  .grid{gap:22px 12px}
  .stats{gap:22px}
  .container{padding:0 16px}
  .hero-grid{min-height:0}
  .buy{flex-direction:column}
}
`;

/* =====================================================================
   DADOS
   ===================================================================== */
const COLORWAYS = {
  preto:   { name: "Preto",   upper: "#1b1b1b", accent: "#5a5a5a", sole: "#f1f1f1", lace: "#e9e9e9" },
  branco:  { name: "Branco",  upper: "#f4f4f4", accent: "#b9b9b9", sole: "#d9d9d9", lace: "#ffffff" },
  cinza:   { name: "Cinza",   upper: "#8c8c8c", accent: "#262626", sole: "#efefef", lace: "#d8d8d8" },
  grafite: { name: "Grafite", upper: "#3b3b3b", accent: "#a8a8a8", sole: "#e4e4e4", lace: "#cfcfcf" },
};
const PRODUCTS = [
  { id: 1, name: "Air Max 90",    cat: "Masculino", price: 899.99, old: 1099.99, tag: "Novo",         colors: ["preto", "branco", "cinza"] },
  { id: 2, name: "Air Force 1",   cat: "Masculino", price: 799.99, old: null,    tag: "",             colors: ["branco", "preto"] },
  { id: 3, name: "Pegasus 41",    cat: "Feminino",  price: 949.99, old: null,    tag: "Mais vendido", colors: ["cinza", "preto", "branco"] },
  { id: 4, name: "Dunk Low",      cat: "Feminino",  price: 849.99, old: 999.99,  tag: "-15%",         colors: ["grafite", "branco"] },
  { id: 5, name: "Revolution 7",  cat: "Masculino", price: 399.99, old: 499.99,  tag: "Oferta",       colors: ["preto", "cinza"] },
  { id: 6, name: "Court Vision",  cat: "Feminino",  price: 449.99, old: null,    tag: "",             colors: ["branco", "grafite"] },
  { id: 7, name: "Star Runner 4", cat: "Infantil",  price: 299.99, old: null,    tag: "Novo",         colors: ["cinza", "preto"] },
  { id: 8, name: "Flex Runner 3", cat: "Infantil",  price: 249.99, old: 299.99,  tag: "Oferta",       colors: ["grafite", "branco"] },
];
const CATS = ["Todos", "Masculino", "Feminino", "Infantil"];
const SIZES = [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44];
const FREE_SHIPPING = 299;
const slug = (n) => n.toLowerCase().replace(/\s+/g, "-");
// Procura /public/img/air-max-90-preto.png, depois /public/img/air-max-90.png
const productImgs = (p, color) => [`/img/${slug(p.name)}-${color}.png`, `/img/${slug(p.name)}.png`];
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* =====================================================================
   TÊNIS EM SVG (ilustração que muda de cor conforme o colorway)
   Para usar fotos reais, troque <Sneaker /> por <img src="..." />
   ===================================================================== */
function Sneaker({ color = "preto", className }) {
  const c = COLORWAYS[color];
  const id = useId().replace(/:/g, "");
  const upper = "M40 162 L48 104 Q50 90 64 88 L100 84 Q118 82 130 72 L158 48 Q166 42 177 46 L206 60 Q226 70 250 76 L320 92 Q376 106 398 138 Q408 152 398 162 Z";
  return (
    <svg className={className} viewBox="0 0 420 240" role="img" aria-label={`Tênis ${c.name}`}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
      </defs>
      {/* entressola */}
      <path d="M26 162 H392 Q410 162 407 178 Q404 198 380 200 H66 Q30 200 24 180 Z" fill={c.sole} />
      <path d="M30 186 H396" stroke="#000" strokeOpacity=".14" strokeWidth="3" />
      <path d="M40 196 H372" stroke="#000" strokeOpacity=".28" strokeWidth="4" strokeLinecap="round" />
      {/* cabedal */}
      <path d={upper} fill={c.upper} />
      <path d="M40 162 L48 104 Q50 90 64 88 L98 85 L104 162 Z" fill={c.accent} />
      <path d="M326 96 Q378 110 398 138 Q408 152 398 162 H318 Q322 128 326 96 Z" fill={c.accent} />
      <path d="M112 160 Q150 112 214 104 Q262 100 292 160" fill="none" stroke={c.accent} strokeWidth="9" strokeLinecap="round" />
      <path d="M126 160 Q158 124 214 118 Q252 114 276 160" fill="none" stroke={c.lace} strokeOpacity=".55" strokeWidth="2" />
      {/* gola e língua */}
      <path d="M64 88 Q84 74 118 76 Q128 78 134 70 L158 48 L138 66 Q104 80 64 88 Z" fill="#000" opacity=".55" />
      <path d="M158 48 Q166 30 186 34 L212 46 L178 62 Z" fill={c.accent} />
      {/* cadarços */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${172 + i * 21} ${58 + i * 6.5} l26 -13`} stroke={c.lace} strokeWidth="6" strokeLinecap="round" />
      ))}
      {/* brilho */}
      <path d={upper} fill={`url(#g${id})`} />
    </svg>
  );
}

function Shoe({ color = "preto", srcs = [], className }) {
  const [i, setI] = useState(0);
  const key = srcs.join("|");
  useEffect(() => setI(0), [key]);
  if (i < srcs.length) {
    return <img className={className} src={srcs[i]} alt="Tênis" loading="lazy" onError={() => setI(i + 1)} />;
  }
  return <Sneaker color={color} className={className} />;
}

/* =====================================================================
   COMPONENTES
   ===================================================================== */
function Header({ count, favCount, query, setQuery, onCart, onTheme }) {
  const [open, setOpen] = useState(false);
  const go = () => setOpen(false);
  return (
    <header>
      <div className="container nav">
        <a href="#" className="logo">NIKE</a>
        <nav className={`menu ${open ? "open" : ""}`}>
          <a href="#produtos" onClick={go}>Novidades</a>
          <a href="#categorias" onClick={go}>Categorias</a>
          <a href="#produtos" onClick={go}>Ofertas</a>
          <a href="#beneficios" onClick={go}>Benefícios</a>
        </nav>
        <label className="search">
          <span aria-hidden>⌕</span>&nbsp;
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar tênis" />
        </label>
        <button className="icon-btn" onClick={onTheme} aria-label="Alternar tema">◐</button>
        <button className="icon-btn" aria-label="Favoritos">♡{favCount > 0 && <span className="badge">{favCount}</span>}</button>
        <button className="icon-btn" onClick={onCart} aria-label="Carrinho">🛍<span className="badge">{count}</span></button>
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>
    </header>
  );
}

function Hero() {
  const [color, setColor] = useState("preto");
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">COLEÇÃO 2026</span>
          <h1>Mova-se<br />sem limites.</h1>
          <p>Tecnologia de amortecimento, design icônico e conforto para o treino e para o dia a dia.</p>
          <div className="cta">
            <a href="#produtos" className="btn">Comprar agora →</a>
            <a href="#categorias" className="btn ghost">Ver categorias</a>
          </div>
          <div className="stats">
            <div><b>+120</b><span>Modelos</span></div>
            <div><b>6x</b><span>Sem juros</span></div>
            <div><b>30 dias</b><span>Para trocar</span></div>
          </div>
        </div>
        <div className="hero-stage">
          <div className="hero-bg">AIR</div>
          <Shoe color={color} srcs={[`/img/hero-${color}.png`, "/img/hero.png"]} className="hero-shoe" />
          <div className="dots">
            Cor
            {Object.keys(COLORWAYS).map((k) => (
              <button
                key={k}
                aria-label={COLORWAYS[k].name}
                className={`dot ${color === k ? "on" : ""}`}
                style={{ background: COLORWAYS[k].upper }}
                onClick={() => setColor(k)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  const words = ["FRETE GRÁTIS", "AIR MAX", "NOVA COLEÇÃO", "PEGASUS", "6X SEM JUROS", "DUNK", "TROCA EM 30 DIAS"];
  const row = words.map((w, i) => <span key={i}>{w} ●</span>);
  return <div className="strip"><div>{row}{row}{row}{row}</div></div>;
}

function Categories({ onPick }) {
  const items = [
    ["Masculino", "Performance e street", "preto"],
    ["Feminino", "Conforto e estilo", "branco"],
    ["Infantil", "Para os pequenos", "cinza"],
  ];
  return (
    <section id="categorias" className="pad">
      <div className="container">
        <div className="head"><div><h2>Compre por categoria</h2><p>Encontre o par ideal para cada pessoa.</p></div></div>
        <div className="cats">
          {items.map(([name, sub, col]) => (
            <a key={name} href="#produtos" className="cat" onClick={() => onPick(name)}>
              <div><h3>{name}</h3><small>{sub}</small></div>
              <Shoe color={col} srcs={[`/img/cat-${name.toLowerCase()}.png`]} />
              <span className="go">Ver produtos →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p, fav, onFav, onAdd }) {
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState(41);
  const color = p.colors[ci];
  return (
    <article className="card">
      <div className="thumb">
        {p.tag && <span className="tag">{p.tag}</span>}
        <button className={`fav ${fav ? "on" : ""}`} onClick={() => onFav(p.id)} aria-label="Favoritar">{fav ? "♥" : "♡"}</button>
        <Shoe color={color} srcs={productImgs(p, color)} />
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

function Products({ filter, setFilter, query, favs, onFav, onAdd }) {
  const [sort, setSort] = useState("rel");
  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => (filter === "Todos" || p.cat === filter) && p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "desc") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [filter, query, sort]);
  return (
    <section id="produtos" className="pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <div className="head">
          <div><h2>Mais vendidos</h2><p>{list.length} produtos</p></div>
          <div className="tools">
            {CATS.map((c) => <button key={c} className={`chip ${filter === c ? "on" : ""}`} onClick={() => setFilter(c)}>{c}</button>)}
            <select className="sel" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
              <option value="rel">Relevância</option>
              <option value="asc">Menor preço</option>
              <option value="desc">Maior preço</option>
            </select>
          </div>
        </div>
        <div className="grid">
          {list.length
            ? list.map((p) => <ProductCard key={p.id} p={p} fav={favs.includes(p.id)} onFav={onFav} onAdd={onAdd} />)
            : <p className="empty">Nenhum produto encontrado.</p>}
        </div>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section style={{ paddingBottom: 80 }}>
      <div className="container">
        <div className="banner">
          <div>
            <span className="eyebrow" style={{ background: "#fff", color: "#111" }}>EDIÇÃO LIMITADA</span>
            <h2>Air Max<br />Night Series</h2>
            <p>Amortecimento visível, visual marcante. Ganhe 20% off na primeira compra com o cupom NIKE20.</p>
            <a href="#produtos" className="btn">Garantir o meu →</a>
          </div>
          <Shoe color="grafite" srcs={["/img/banner.png"]} />
        </div>
      </div>
    </section>
  );
}

function Perks() {
  const list = [
    ["🚚", "Frete grátis", `Em compras acima de ${brl(FREE_SHIPPING)}.`],
    ["↺", "Troca fácil", "30 dias para trocar ou devolver."],
    ["💳", "6x sem juros", "No cartão de crédito."],
    ["🔒", "Compra segura", "Seus dados protegidos."],
  ];
  return (
    <section id="beneficios" style={{ paddingBottom: 80 }}>
      <div className="container perks">
        {list.map(([i, t, d]) => <div className="perk" key={t}><i>{i}</i><h4>{t}</h4><p>{d}</p></div>)}
      </div>
    </section>
  );
}

function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <section className="news pad">
      <div className="container">
        <h2>Faça parte do Nike Member</h2>
        <p>Receba lançamentos, ofertas e acesso antecipado.</p>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); e.target.reset(); }}>
          <input type="email" placeholder="Seu melhor e-mail" required />
          <button className="btn" type="submit">Cadastrar</button>
        </form>
        {sent && <p style={{ marginTop: 14, fontWeight: 700 }}>Cadastro realizado. Obrigado!</p>}
      </div>
    </section>
  );
}

function Footer() {
  const cols = {
    Ajuda: ["Status do pedido", "Entrega", "Trocas e devoluções", "Fale conosco"],
    Empresa: ["Sobre", "Carreiras", "Sustentabilidade", "Imprensa"],
    Comprar: ["Masculino", "Feminino", "Infantil", "Ofertas"],
    Siga: ["Instagram", "YouTube", "X", "TikTok"],
  };
  return (
    <footer>
      <div className="container">
        <div className="foot">
          <div><a href="#" className="logo">NIKE</a><p>Projeto de estudo inspirado em e-commerce esportivo.</p></div>
          {Object.entries(cols).map(([t, ls]) => <div key={t}><h4>{t}</h4>{ls.map((l) => <a key={l} href="#">{l}</a>)}</div>)}
        </div>
        <div className="copy"><span>© 2026 Projeto de estudo, sem fins comerciais.</span><span>Política de privacidade · Termos de uso</span></div>
      </div>
    </footer>
  );
}

function Cart({ open, onClose, cart, onQty, onRemove }) {
  const total = cart.reduce((s, i) => s + i.qty * PRODUCTS.find((p) => p.id === i.id).price, 0);
  const missing = Math.max(0, FREE_SHIPPING - total);
  const shipping = total === 0 || missing === 0 ? 0 : 24.9;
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
                <div className="mini"><Shoe color={i.color} srcs={productImgs(p, i.color)} /></div>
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
          <button className="btn" onClick={() => cart.length && alert("Aqui entra a integração de pagamento (checkout).")}>Finalizar compra</button>
        </div>
      </aside>
    </>
  );
}

/* =====================================================================
   APP
   ===================================================================== */
function App() {
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const [cart, setCart] = useState(() => read("nike-cart-v2", []));
  const [favs, setFavs] = useState(() => read("nike-favs", []));
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");

  useEffect(() => { try { localStorage.setItem("nike-cart-v2", JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { try { localStorage.setItem("nike-favs", JSON.stringify(favs)); } catch {} }, [favs]);

  const add = (id, color, size) => {
    const key = `${id}-${color}-${size}`;
    setCart((c) => c.some((i) => i.key === key)
      ? c.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      : [...c, { key, id, color, size, qty: 1 }]);
    setOpen(true);
  };
  const qty = (key, d) => setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0));
  const remove = (key) => setCart((c) => c.filter((i) => i.key !== key));
  const fav = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const theme = () => {
    const r = document.documentElement;
    r.setAttribute("data-theme", getComputedStyle(r).colorScheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <style>{css}</style>
      <div className="promo">Frete grátis acima de R$ 299 · 6x sem juros · Cupom NIKE20 na primeira compra</div>
      <Header count={cart.reduce((s, i) => s + i.qty, 0)} favCount={favs.length} query={query} setQuery={setQuery} onCart={() => setOpen(true)} onTheme={theme} />
      <main>
        <Hero />
        <Strip />
        <Categories onPick={setFilter} />
        <Products filter={filter} setFilter={setFilter} query={query} favs={favs} onFav={fav} onAdd={add} />
        <Banner />
        <Perks />
        <Newsletter />
      </main>
      <Footer />
      <Cart open={open} onClose={() => setOpen(false)} cart={cart} onQty={qty} onRemove={remove} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);