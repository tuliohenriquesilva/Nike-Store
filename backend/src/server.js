import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { MercadoPagoConfig, Preference, Payment } from "mercadopago";

const {
  PORT = 3333,
  FRONTEND_URL = "http://localhost:5173",
  BACKEND_URL = "http://localhost:3333",
  MONGODB_URI,
  MP_ACCESS_TOKEN,
} = process.env;

if (!MONGODB_URI) { console.error("Falta MONGODB_URI no arquivo .env"); process.exit(1); }
if (!MP_ACCESS_TOKEN) { console.error("Falta MP_ACCESS_TOKEN no arquivo .env"); process.exit(1); }

const mp = new MercadoPagoConfig({ accessToken: MP_ACCESS_TOKEN });
const app = express();
app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

/* =====================================================================
   MODELOS (MongoDB / Mongoose)
   ===================================================================== */
const Produto = mongoose.model("Produto", new mongoose.Schema({
  id: { type: Number, unique: true, required: true },
  name: { type: String, required: true },
  cat: { type: String, required: true },
  price: { type: Number, required: true },
}));

const Pedido = mongoose.model("Pedido", new mongoose.Schema({
  status: { type: String, default: "PENDENTE" },
  subtotal: Number,
  frete: Number,
  total: Number,
  pagamentoId: String,
  itens: [{
    produtoId: Number,
    nome: String,
    cor: String,
    tamanho: Number,
    qtd: Number,
    preco: Number,
  }],
}, { timestamps: true }));

// Produtos iniciais (cadastrados automaticamente se a coleção estiver vazia)
const SEED = [
  { id: 1, name: "Air Max 90",    cat: "Masculino", price: 899.99 },
  { id: 2, name: "Air Force 1",   cat: "Masculino", price: 799.99 },
  { id: 3, name: "Pegasus 41",    cat: "Feminino",  price: 949.99 },
  { id: 4, name: "Dunk Low",      cat: "Feminino",  price: 849.99 },
  { id: 5, name: "Revolution 7",  cat: "Masculino", price: 399.99 },
  { id: 6, name: "Court Vision",  cat: "Feminino",  price: 449.99 },
  { id: 7, name: "Star Runner 4", cat: "Infantil",  price: 299.99 },
  { id: 8, name: "Flex Runner 3", cat: "Infantil",  price: 249.99 },
];
const FREE_SHIPPING = 299;
const SHIPPING = 24.9;

/* =====================================================================
   ROTAS
   ===================================================================== */
app.get("/api/produtos", async (req, res) => {
  const produtos = await Produto.find().sort({ id: 1 }).select("-_id -__v").lean();
  res.json(produtos);
});

// Cria o pedido no MongoDB e a preferência de pagamento no Mercado Pago
app.post("/api/pedidos", async (req, res) => {
  let pedido;
  try {
    const { itens } = req.body;
    if (!Array.isArray(itens) || !itens.length) return res.status(400).json({ erro: "Carrinho vazio" });

    // Os preços vêm SEMPRE do banco, nunca do front
    const ids = [...new Set(itens.map((i) => Number(i.id)))];
    const produtos = await Produto.find({ id: { $in: ids } }).lean();

    const linhas = [];
    for (const i of itens) {
      const produto = produtos.find((p) => p.id === Number(i.id));
      const qtd = Number(i.qty);
      if (!produto || !Number.isInteger(qtd) || qtd < 1 || qtd > 10) {
        return res.status(400).json({ erro: "Item inválido" });
      }
      linhas.push({
        produtoId: produto.id, nome: produto.name, preco: produto.price,
        cor: String(i.color || ""), tamanho: Number(i.size) || null, qtd,
      });
    }

    const subtotal = linhas.reduce((s, l) => s + l.preco * l.qtd, 0);
    const frete = subtotal >= FREE_SHIPPING ? 0 : SHIPPING;
    const total = Number((subtotal + frete).toFixed(2));

    pedido = await Pedido.create({
      itens: linhas, subtotal: Number(subtotal.toFixed(2)), frete, total,
    });

    const items = linhas.map((l) => ({
      id: String(l.produtoId),
      title: `${l.nome} - ${l.cor} - Tam. ${l.tamanho}`,
      quantity: l.qtd,
      unit_price: l.preco,
      currency_id: "BRL",
    }));
    if (frete > 0) items.push({ id: "frete", title: "Frete", quantity: 1, unit_price: frete, currency_id: "BRL" });

    const id = pedido._id.toString();
    const body = { items, external_reference: id };

    // O Mercado Pago só aceita URLs https. Em localhost (http) essas partes são puladas.
    if (FRONTEND_URL.startsWith("https")) {
      body.back_urls = {
        success: `${FRONTEND_URL}/?pagamento=sucesso&pedido=${id}`,
        pending: `${FRONTEND_URL}/?pagamento=pendente&pedido=${id}`,
        failure: `${FRONTEND_URL}/?pagamento=falhou&pedido=${id}`,
      };
      body.auto_return = "approved";
    }
    if (BACKEND_URL.startsWith("https")) {
      body.notification_url = `${BACKEND_URL}/api/pagamentos/webhook`;
    }

    const pref = await new Preference(mp).create({ body });
    res.json({ pedidoId: id, total, checkoutUrl: pref.init_point });
  } catch (e) {
    console.error(e);
    if (pedido) await Pedido.findByIdAndUpdate(pedido._id, { status: "ERRO" });
    res.status(500).json({ erro: "Erro ao criar pedido" });
  }
});

app.get("/api/pedidos/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ erro: "ID inválido" });
  const pedido = await Pedido.findById(req.params.id).lean();
  pedido ? res.json(pedido) : res.status(404).json({ erro: "Pedido não encontrado" });
});

// Webhook: o Mercado Pago avisa aqui quando um pagamento muda de status
app.post("/api/pagamentos/webhook", async (req, res) => {
  res.sendStatus(200); // responde rápido
  try {
    const tipo = req.body?.type || req.query.type || req.query.topic;
    const paymentId = req.body?.data?.id || req.query["data.id"] || req.query.id;
    if (tipo !== "payment" || !paymentId) return;

    // Nunca confie só na notificação: consulta o pagamento direto na API
    const pagamento = await new Payment(mp).get({ id: paymentId });

    const ref = pagamento.external_reference;
    if (!mongoose.isValidObjectId(ref)) return;
    const pedido = await Pedido.findById(ref);
    if (!pedido) return;

    // Segurança: só marca como pago se o valor bate com o total do pedido
    if (pagamento.status === "approved" && Number(pagamento.transaction_amount) < pedido.total) return;

    const mapa = {
      approved: "PAGO", pending: "PENDENTE", in_process: "PENDENTE",
      rejected: "RECUSADO", cancelled: "CANCELADO", refunded: "REEMBOLSADO", charged_back: "CONTESTADO",
    };
    pedido.status = mapa[pagamento.status] || pedido.status;
    pedido.pagamentoId = String(pagamento.id);
    await pedido.save();
  } catch (e) {
    console.error("Erro no webhook:", e.message);
  }
});

/* =====================================================================
   INICIAR
   ===================================================================== */
try {
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB conectado");
  if ((await Produto.countDocuments()) === 0) {
    await Produto.insertMany(SEED);
    console.log("Produtos iniciais cadastrados");
  }
  app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
} catch (e) {
  console.error("Não foi possível conectar ao MongoDB:", e.message);
  process.exit(1);
}
