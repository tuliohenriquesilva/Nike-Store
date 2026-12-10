export const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const slug = (n) => n.toLowerCase().replace(/\s+/g, "-");

// Fotos opcionais em public/img: air-max-90-preto.png, depois air-max-90.png
export const productImgs = (p, color) => [`/img/${slug(p.name)}-${color}.png`, `/img/${slug(p.name)}.png`];

// Modelos 3D em public/models. Para um modelo próprio, adicione  model: "air-max-90.glb"  ao produto
// em data/products.js. Sem isso (ou se o arquivo falhar), usa o modelo padrão shoe.glb.
export const modelSrcs = (p) => (p.model ? [`/models/${p.model}`, "/models/shoe.glb"] : ["/models/shoe.glb"]);
