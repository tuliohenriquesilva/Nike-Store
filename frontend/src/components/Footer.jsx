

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
        <div className="copy"><span>© 2026 Projeto de estudo, sem fins comerciais. Modelo 3D de exemplo: Shopify, CC BY 4.0.</span><span>Política de privacidade · Termos de uso</span></div>
      </div>
    </footer>
  );
}

export default Footer;
