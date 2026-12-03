# 👟 Nike Store Full Stack

E-commerce completo de tênis com **front-end em React**, **API em Node.js/Express**, **banco de dados** e **pagamentos online** (Pix, cartão e boleto) via **Mercado Pago**.

> ⚠️ Projeto **de estudo**, sem fins comerciais e sem vínculo com a Nike, Inc. Use sempre as **credenciais de teste** do provedor de pagamento durante o desenvolvimento.

---

## ✨ Funcionalidades

**Loja (cliente)**
- Catálogo com filtro por categoria, busca e ordenação
- Escolha de cor e tamanho, favoritos
- Carrinho com frete grátis acima de um valor
- Cadastro e login de usuários
- Checkout com pagamento por Pix, cartão e boleto
- Histórico e status dos pedidos
- Tema claro/escuro e layout responsivo

**API (servidor)**
- CRUD de produtos
- Autenticação com **JWT** e senhas criptografadas com **bcrypt**
- Criação de pedidos com **preço recalculado no servidor**
- Integração com a API de pagamentos e **webhook** de confirmação
- Controle de estoque e status do pedido

---

## 🧱 Arquitetura

```
┌─────────────┐   HTTPS    ┌──────────────┐   SQL   ┌────────────┐
│  React/Vite │ ─────────▶ │ Node/Express │ ──────▶ │  Banco de  │
│  (front)    │ ◀───────── │   (API)      │ ◀────── │   dados    │
└─────────────┘            └──────┬───────┘         └────────────┘
                                  │  ▲
                   cria pagamento │  │ webhook (status)
                                  ▼  │
                          ┌─────────────────┐
                          │  Mercado Pago   │
                          └─────────────────┘
```

---

## 🛠️ Tecnologias

| Camada | Tecnologias |
|--------|-------------|
| Front-end | React, Vite, CSS |
| Back-end | Node.js, Express |
| Banco de dados | SQLite (desenvolvimento) ou PostgreSQL (produção), com Prisma |
| Autenticação | JWT, bcrypt |
| Pagamentos | Mercado Pago (SDK oficial `mercadopago`) |
| Qualidade | ESLint |

---

## 📁 Estrutura

```
nike-store-fullstack/
├── frontend/
│   ├── public/img/
│   ├── src/
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── server.js
│   │   ├── routes/        (auth, produtos, pedidos, pagamentos)
│   │   ├── middlewares/   (autenticação, erros)
│   │   └── services/      (mercado-pago)
│   ├── .env
│   └── package.json
└── README.md
```

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- [Git](https://git-scm.com/)
- Conta de desenvolvedor no [Mercado Pago Developers](https://www.mercadopago.com.br/developers) com **credenciais de teste**

---

## 🚀 Como executar

### 1. Clonar o repositório
```bash
git clone https://github.com/SEU-USUARIO/nike-store-fullstack.git
cd nike-store-fullstack
```

### 2. Back-end
```bash
cd backend
npm install
cp .env.example .env      # depois preencha as variáveis
npx prisma migrate dev    # cria o banco e as tabelas
npm run seed              # (opcional) cadastra produtos de exemplo
npm run dev
```
A API sobe em `http://localhost:3333`.

### 3. Front-end
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
A loja abre em `http://localhost:5173`.

---

## 🔐 Variáveis de ambiente

### `backend/.env`
```env
PORT=3333
DATABASE_URL="file:./dev.db"
JWT_SECRET=troque-por-uma-chave-longa-e-aleatoria
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:3333

# Mercado Pago (use as credenciais de TESTE)
MP_ACCESS_TOKEN=TEST-xxxxxxxxxxxxxxxx
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:3333
```

> 🚨 **Nunca** envie arquivos `.env` para o GitHub e **nunca** coloque o `MP_ACCESS_TOKEN` no front-end. Confirme que `.env` está no `.gitignore` e mantenha um `.env.example` apenas com os nomes das variáveis.

---

## 💳 Fluxo de pagamento

1. O cliente monta o carrinho e clica em **Finalizar compra**.
2. O front envia ao servidor apenas os **IDs, cores, tamanhos e quantidades**.
3. O servidor busca os preços no **banco de dados**, calcula o total e cria o pedido com status `PENDENTE`.
4. O servidor cria a **preferência de pagamento** no Mercado Pago e devolve o link de checkout.
5. O cliente paga (Pix, cartão ou boleto) no ambiente do Mercado Pago e é redirecionado de volta para a loja.
6. O Mercado Pago chama o **webhook** `POST /api/pagamentos/webhook`.
7. O servidor **consulta o pagamento na API do Mercado Pago** para confirmar o status real, e só então atualiza o pedido para `PAGO`, `RECUSADO` ou `CANCELADO`.

### Boas práticas de segurança
- Nunca confie no preço enviado pelo front: **recalcule sempre no servidor**.
- Nunca marque um pedido como pago apenas pela volta do cliente à loja; use o **webhook** e confirme na API.
- Valide a origem das notificações (assinatura do webhook, conforme a documentação do provedor).
- Guarde apenas o necessário: dados de cartão **nunca** passam pelo seu servidor.
- Use HTTPS em produção e configure **CORS** para aceitar só o domínio da loja.

### Testando pagamentos
Use os **usuários e cartões de teste** da documentação do Mercado Pago. Para receber webhooks em ambiente local, exponha a API com uma ferramenta de túnel (como ngrok) e informe a URL pública em `BACKEND_URL`.

---

## 📡 Endpoints da API

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/registrar` | Cria uma conta |
| POST | `/api/auth/login` | Retorna o token JWT |
| GET | `/api/auth/eu` | Dados do usuário logado |

### Produtos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/produtos` | Lista (aceita `?categoria=`, `?busca=`, `?ordem=`) |
| GET | `/api/produtos/:id` | Detalhes de um produto |
| POST | `/api/produtos` | Cria produto (admin) |
| PUT | `/api/produtos/:id` | Atualiza produto (admin) |
| DELETE | `/api/produtos/:id` | Remove produto (admin) |

### Pedidos
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/pedidos` | Cria pedido e devolve o link de pagamento |
| GET | `/api/pedidos` | Pedidos do usuário logado |
| GET | `/api/pedidos/:id` | Detalhes e status de um pedido |

### Pagamentos
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/pagamentos/webhook` | Recebe notificações do Mercado Pago |

---

## 🗃️ Modelo de dados

- **Usuario**: id, nome, email, senhaHash, papel (`CLIENTE` ou `ADMIN`)
- **Produto**: id, nome, categoria, preco, precoAntigo, tag, cores, estoque
- **Pedido**: id, usuarioId, total, frete, status, pagamentoId, criadoEm
- **ItemPedido**: id, pedidoId, produtoId, cor, tamanho, quantidade, precoUnitario

Status do pedido: `PENDENTE` → `PAGO` → `ENVIADO` → `ENTREGUE` (ou `CANCELADO` / `RECUSADO`).

---

## 🌐 Deploy

| Parte | Sugestão |
|-------|----------|
| Front-end | Vercel ou Netlify |
| Back-end | Render, Railway ou Fly.io |
| Banco de dados | PostgreSQL gerenciado (Neon, Supabase ou Railway) |

Em produção, troque o SQLite por PostgreSQL, ajuste `DATABASE_URL`, `FRONTEND_URL` e `BACKEND_URL`, e use as credenciais **de produção** do provedor de pagamento.

---

## 🗺️ Roadmap

- [ ] API de produtos com banco de dados
- [ ] Cadastro e login (JWT)
- [ ] Criação de pedidos com cálculo no servidor
- [ ] Integração com Mercado Pago e webhook
- [ ] Painel administrativo
- [ ] Cálculo de frete por CEP
- [ ] E-mails de confirmação de pedido
- [ ] Testes automatizados
- [ ] Cupons de desconto

---

## 📄 Licença

Projeto de estudo, livre para uso educacional.
