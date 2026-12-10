// Catálogo da loja. Para adicionar um tênis, basta incluir um item em PRODUCTS.
// Cada cor aponta para uma variante do modelo 3D (variant) e define a cor da bolinha (upper).
export const COLORWAYS = {
  preto:   { variant: "street", name: "Preto",   upper: "#1b1b1b", accent: "#5a5a5a", sole: "#f1f1f1", lace: "#e9e9e9" },
  branco:  { variant: "beach", name: "Rosa",   upper: "#d6a5ab", accent: "#b9b9b9", sole: "#d9d9d9", lace: "#ffffff" },
  cinza:   { variant: "midnight", name: "Azul",   upper: "#1f7fb5", accent: "#262626", sole: "#efefef", lace: "#d8d8d8" },
  grafite: { variant: "street", name: "Grafite", upper: "#3b3b3b", accent: "#a8a8a8", sole: "#e4e4e4", lace: "#cfcfcf" },
};

export const PRODUCTS = [
  { id: 1, name: "Air Max 90",    cat: "Masculino", price: 899.99, old: 1099.99, tag: "Novo",         colors: ["preto", "branco", "cinza"] },
  { id: 2, name: "Air Force 1",   cat: "Masculino", price: 799.99, old: null,    tag: "",             colors: ["branco", "preto"] },
  { id: 3, name: "Pegasus 41",    cat: "Feminino",  price: 949.99, old: null,    tag: "Mais vendido", colors: ["cinza", "preto", "branco"] },
  { id: 4, name: "Dunk Low",      cat: "Feminino",  price: 849.99, old: 999.99,  tag: "-15%",         colors: ["grafite", "branco"] },
  { id: 5, name: "Revolution 7",  cat: "Masculino", price: 399.99, old: 499.99,  tag: "Oferta",       colors: ["preto", "cinza"] },
  { id: 6, name: "Court Vision",  cat: "Feminino",  price: 449.99, old: null,    tag: "",             colors: ["branco", "grafite"] },
  { id: 7, name: "Star Runner 4", cat: "Infantil",  price: 299.99, old: null,    tag: "Novo",         colors: ["cinza", "preto"] },
  { id: 8, name: "Flex Runner 3", cat: "Infantil",  price: 249.99, old: 299.99,  tag: "Oferta",       colors: ["grafite", "branco"] },
];

export const CATS = ["Todos", "Masculino", "Feminino", "Infantil"];
export const SIZES = [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44];
export const FREE_SHIPPING = 299;
export const SHIPPING_FEE = 24.9;
