import { useState, useMemo } from "react";
import { PRODUCTS, CATS } from "../data/products";
import ProductCard from "./ProductCard";

function ProductGrid({ filter, setFilter, query, favs, onFav, onAdd }) {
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

export default ProductGrid;
