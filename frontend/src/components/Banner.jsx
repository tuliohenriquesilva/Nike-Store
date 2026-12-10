import Shoe from "./Shoe";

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
          <Shoe srcs={["/img/banner.png"]} label="Foto do banner" />
        </div>
      </div>
    </section>
  );
}

export default Banner;
