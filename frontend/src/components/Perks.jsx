import { FREE_SHIPPING } from "../data/products";
import { brl } from "../utils/format";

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

export default Perks;
