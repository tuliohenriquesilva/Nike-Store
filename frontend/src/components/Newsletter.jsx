import { useState } from "react";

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

export default Newsletter;
