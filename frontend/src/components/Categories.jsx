import Shoe from "./Shoe";

function Categories({ onPick }) {
  const items = [
    ["Masculino", "Performance e street"],
    ["Feminino", "Conforto e estilo"],
    ["Infantil", "Para os pequenos"],
  ];
  return (
    <section id="categorias" className="pad">
      <div className="container">
        <div className="head"><div><h2>Compre por categoria</h2><p>Encontre o par ideal para cada pessoa.</p></div></div>
        <div className="cats">
          {items.map(([name, sub]) => (
            <a key={name} href="#produtos" className="cat" onClick={() => onPick(name)}>
              <div><h3>{name}</h3><small>{sub}</small></div>
              <Shoe srcs={[`/img/cat-${name.toLowerCase()}.png`]} label={name} />
              <span className="go">Ver produtos →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
