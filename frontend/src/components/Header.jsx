import { useState } from "react";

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

export default Header;
