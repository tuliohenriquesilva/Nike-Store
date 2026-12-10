

function Strip() {
  const words = ["FRETE GRÁTIS", "AIR MAX", "NOVA COLEÇÃO", "PEGASUS", "6X SEM JUROS", "DUNK", "TROCA EM 30 DIAS"];
  const row = words.map((w, i) => <span key={i}>{w} ●</span>);
  return <div className="strip"><div>{row}{row}{row}{row}</div></div>;
}

export default Strip;
