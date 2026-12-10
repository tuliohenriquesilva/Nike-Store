# 👟 Nike Store

E-commerce de tênis **full stack** com vitrine **3D interativa**, carrinho de compras e **pagamento online via Mercado Pago**. Front-end em React, API em Node.js/Express e banco de dados MongoDB.

> ⚠️ Projeto **de estudo**, sem fins comerciais e sem vínculo com a Nike, Inc. Marcas e logotipos pertencem aos seus respectivos proprietários.

![Vitrine 3D da loja](docs/preview.png)

---

## ✨ Funcionalidades

**Loja (front-end)**
- Vitrine 3D com tênis que gira ao arrastar e **anel giratório** de produtos
- Troca de cor e de tamanho antes de comprar
- Catálogo com **filtro por categoria**, **busca** e **ordenação por preço**
- Favoritos e **carrinho lateral** com quantidade, remoção e subtotal
- Barra de progresso de **frete grátis**
- Carrinho e favoritos salvos no navegador (`localStorage`)
- Tema claro/escuro e layout **responsivo** (desktop e celular)

**API (back-end)**
- Produtos salvos no **MongoDB**, cadastrados automaticamente na primeira execução
- Criação de pedidos com **preço recalculado no servidor**, nunca confiando no valor enviado pelo navegador
- Integração com o **Checkout Pro do Mercado Pago** (Pix, cartão e boleto)
- **Webhook** que confirma o pagamento direto na API do Mercado Pago, conferindo o valor pago antes de marcar o pedido como `PAGO`
- Consulta do status do pedido

---

## 🛠️ Tecnologias

| Camada | Tecnologias |
|--------|-------------|
| Front-end | React 19, Vite, CSS puro, [`<model-viewer>`](https://modelviewer.dev/) (3D) |
| Back-end | Node.js, Express, CORS |
| Banco de dados | MongoDB Atlas, Mongoose |
| Pagamentos | Mercado Pago (SDK oficial `mercadopago`) |
| Qualidade | ESLint |

---

## 📁 Estrutura

```
Nike-Store/
├── frontend/
│   ├── public/
│   │   ├── models/          modelos 3D (.glb)
│   │   └── img/             fotos opcionais dos tênis (.png)
│   └── src/
│       ├── components/      Header, Showcase, ProductCard, Cart, ...
│       ├── data/            catálogo de produtos e constantes
│       ├── services/        chamadas à API
│       ├── utils/           formatação e localStorage
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
├── backend/
│   └── src/
│       └── server.js        rotas, modelos e integração com o Mercado Pago
├── docs/
│   └── preview.png
└── README.md
```

---

## 🚀 Como executar

**Pré-requisitos:** [Node.js](https://nodejs.org/) (LTS), uma conta no [MongoDB Atlas](https://www.mongodb.com/atlas) e uma aplicação no [Mercado Pago Developers](https://www.mercadopago.com.br/developers) com **credenciais de teste**.

### 1. Clonar
```bash
git clone https://github.com/tuliohenriquesilva/Nike-Store.git
cd Nike-Store
```

### 2. Back-end
```bash
cd backend
npm install
cp .env.example .env     # no Windows: copy .env.example .env
```
Preencha o `.env` com seus dados (veja a seção abaixo) e rode:
```bash
npm run dev
```
Deve aparecer `MongoDB conectado` e `API rodando em http://localhost:3333`.

### 3. Front-end
Em outro terminal:
```bash
cd frontend
npm install
npm run dev
```
Abra `http://localhost:5173`.

---

## 🔐 Variáveis de ambiente

`backend/.env`
```env
PORT=3333
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:3333
MONGODB_URI=sua-string-de-conexao-do-atlas
MP_ACCESS_TOKEN=seu-access-token-de-teste
```

`frontend/.env` (opcional)
```env
VITE_API_URL=http://localhost:3333
```

> 🚨 O arquivo `.env` contém senhas e **nunca deve ser enviado ao GitHub**. Ele já está no `.gitignore`. Use sempre o `.env.example`, que só tem os nomes das variáveis.

---

## 💳 Fluxo de pagamento

1. O cliente clica em **Finalizar compra**. O front envia ao servidor apenas ID, cor, tamanho e quantidade.
2. O servidor busca os preços no **banco de dados**, calcula o total (com frete) e cria o pedido como `PENDENTE`.
3. O servidor cria a preferência de pagamento no Mercado Pago e devolve o link do checkout.
4. O cliente paga no ambiente do Mercado Pago.
5. O Mercado Pago chama o **webhook** da API.
6. A API **consulta o pagamento** no Mercado Pago, confere o valor e só então atualiza o pedido (`PAGO`, `RECUSADO`, `CANCELADO`, ...).

Observações:
- O Mercado Pago exige URLs **https** para o webhook e para o retorno automático. Em `localhost` essas partes ficam desativadas e o pagamento funciona, mas o status do pedido não atualiza sozinho. Para testar o webhook localmente, exponha a API com uma ferramenta de túnel como o ngrok.
- Use sempre credenciais e cartões de **teste** durante o desenvolvimento.

---

## 📡 Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/produtos` | Lista os produtos |
| POST | `/api/pedidos` | Cria o pedido e devolve o link de pagamento (`checkoutUrl`) |
| GET | `/api/pedidos/:id` | Consulta um pedido |
| POST | `/api/pagamentos/webhook` | Recebe notificações do Mercado Pago |

---

## 🧊 Modelos 3D e fotos

- O tênis em 3D usa `frontend/public/models/shoe.glb`. Para um modelo próprio em um produto, coloque o `.glb` na mesma pasta e adicione `model: "nome-do-arquivo.glb"` ao item em `frontend/src/data/products.js`.
- Fotos opcionais: `frontend/public/img/air-max-90.png` (ou `air-max-90-preto.png` por cor). Sem foto, a loja mostra um bloco cinza com o nome.

**Créditos:** o modelo 3D de exemplo ("Materials Variants Shoe") é de Shopify, sob a licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), disponível no repositório [glTF Sample Models](https://github.com/KhronosGroup/glTF-Sample-Models).

---

## 🗺️ Próximos passos

- [ ] Carregar o catálogo da API (`/api/produtos`) em vez do arquivo local
- [ ] Cadastro e login de usuários (JWT)
- [ ] Histórico de pedidos por cliente
- [ ] Controle de estoque
- [ ] Painel administrativo (CRUD de produtos)
- [ ] Cálculo de frete por CEP
- [ ] Testes automatizados
- [ ] Deploy (front na Vercel e API no Railway ou Render)

---

## 📄 Licença

Projeto de estudo, livre para uso educacional.
