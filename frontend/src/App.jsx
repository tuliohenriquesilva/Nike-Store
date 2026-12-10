import { useState, useEffect } from "react";
import Header from "./components/Header";
import Showcase from "./components/Showcase";
import Strip from "./components/Strip";
import Categories from "./components/Categories";
import ProductGrid from "./components/ProductGrid";
import Banner from "./components/Banner";
import Perks from "./components/Perks";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import { readStorage, writeStorage } from "./utils/storage";

function App() {
  const [cart, setCart] = useState(() => readStorage("nike-cart-v2", []));
  const [favs, setFavs] = useState(() => readStorage("nike-favs", []));
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");

  useEffect(() => writeStorage("nike-cart-v2", cart), [cart]);
  useEffect(() => writeStorage("nike-favs", favs), [favs]);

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
      <div className="promo">Frete grátis acima de R$ 299 · 6x sem juros · Cupom NIKE20 na primeira compra</div>
      <Header count={cart.reduce((s, i) => s + i.qty, 0)} favCount={favs.length} query={query} setQuery={setQuery} onCart={() => setOpen(true)} onTheme={theme} />
      <main>
        <Showcase onAdd={add} />
        <Strip />
        <Categories onPick={setFilter} />
        <ProductGrid filter={filter} setFilter={setFilter} query={query} favs={favs} onFav={fav} onAdd={add} />
        <Banner />
        <Perks />
        <Newsletter />
      </main>
      <Footer />
      <Cart open={open} onClose={() => setOpen(false)} cart={cart} onQty={qty} onRemove={remove} />
    </>
  );
}

export default App;
