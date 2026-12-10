import { useState } from "react";

// Foto do tênis (public/img). Sem foto, mostra um bloco cinza com o nome.
function Shoe({ srcs = [], className, label = "" }) {
  const key = srcs.join("|");
  const [state, setState] = useState({ key, i: 0 });
  const i = state.key === key ? state.i : 0;
  if (i < srcs.length) {
    return (
      <img
        className={className} src={srcs[i]} alt={label || "Tênis"} loading="lazy" draggable="false"
        onError={() => setState({ key, i: i + 1 })}
      />
    );
  }
  return <div className={`ph ${className || ""}`}><span>{label}</span></div>;
}

export default Shoe;
