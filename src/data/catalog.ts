export type CategorySlug =
  | "aneis"
  | "colares"
  | "brincos"
  | "pulseiras"
  | "berloques"
  | "tornozeleiras"
  | "kits";

export interface Category {
  slug: CategorySlug;
  name: string;
  description?: string;
  homeOrder?: number;
  cover: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  description?: string;
  gallery: string[];
  inStock: boolean;
  isNew?: boolean;
  bestSeller?: boolean;
}

export const categories: Category[] = [
  {
    slug: "aneis",
    name: "Anéis",
    description: "Toques delicados para o dia a dia.",
    homeOrder: 1,
    cover: "",
  },
  {
    slug: "berloques",
    name: "Berloques",
    description: "Pequenos encantos para personalizar sua joia.",
    homeOrder: 2,
    cover: "",
  },
  {
    slug: "brincos",
    name: "Brincos",
    description: "Detalhes que iluminam o olhar.",
    homeOrder: 3,
    cover: "",
  },
  {
    slug: "colares",
    name: "Colares",
    description: "Brilho suave sobre a pele.",
    homeOrder: 4,
    cover: "",
  },

  {
    slug: "pulseiras",
    name: "Pulseiras",
    description: "Movimento e leveza nos gestos.",
    homeOrder: 5,
    cover: "",
  },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "anel-solitario-slim",
    name: "Anel Solitário Slim",
    price: 129,
    category: "aneis",
    description:
      "Solitário em prata 925 com aro fino e ponto de luz central. Discreto, atemporal e perfeito para usar sozinho ou compor mix de anéis.",
    gallery: [],
    bestSeller: true,
    inStock: true,
  },
  {
    id: "2",
    slug: "anel-trio-minimalista",
    name: "Anel Trio Minimalista",
    price: 145,
    category: "aneis",
    description:
      "Trio de aros finos em prata 925, desenhados para usar juntos ou separados. Mix delicado e moderno.",
    gallery: [],
    isNew: true,
    inStock: true,
  },
  {
    id: "3",
    slug: "argola-torcida",
    name: "Argola Torcida P",
    price: 89,
    category: "brincos",
    description:
      "Argola pequena em prata 925 com detalhe torcido, ideal para uso diário. Acabamento polido e fecho click.",
    gallery: [],
    inStock: true,
  },
  {
    id: "4",
    slug: "brinco-gotas-de-luz",
    name: "Brinco Gotas de Luz",
    price: 79,
    category: "brincos",
    description:
      "Brinco mini em formato de gota em prata 925. Leve, confortável e perfeito para presentear.",
    gallery: [],
    isNew: true,
    inStock: true,
  },
  {
    id: "5",
    slug: "colar-veneziana",
    name: "Colar Veneziana 45 cm",
    price: 156,
    category: "colares",
    description:
      "Colar em prata 925 com elo veneziano clássico e pingente quadrado. Brilho contínuo e caimento elegante.",
    gallery: [],
    inStock: true,
  },
];

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function findCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function productsByCategory(slug: CategorySlug) {
  return products.filter((p) => p.category === slug);
}

export function relatedProducts(
  slug: string,
  category: CategorySlug,
  limit = 4,
) {
  const sameCat = products.filter(
    (p) => p.category === category && p.slug !== slug,
  );
  const others = products.filter(
    (p) => p.category !== category && p.slug !== slug,
  );
  return [...sameCat, ...others].slice(0, limit);
}

export function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}
