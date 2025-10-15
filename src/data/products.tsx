export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  images?: string[];
  description: string;
  specs: {
    material: string;
    weight: string;
    traction: string;
  };
  sizes: number[];
  colors?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Velocity Pro Indoor",
    brand: "Nike",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
    ],
    description: "Premium futsal shoes designed for ultimate speed and control on indoor courts.",
    specs: {
      material: "Synthetic leather upper",
      weight: "245g",
      traction: "Non-marking rubber outsole",
    },
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    colors: ["Green", "Black", "White"],
  },
  {
    id: 2,
    name: "Court Master X",
    brand: "Adidas",
    price: 95.00,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
    ],
    description: "Engineered for precision passes and quick turns on the futsal court.",
    specs: {
      material: "Mesh and synthetic",
      weight: "230g",
      traction: "Gum rubber sole",
    },
    sizes: [39, 40, 41, 42, 43, 44],
    colors: ["Black", "Blue"],
  },
  {
    id: 3,
    name: "Agility Strike",
    brand: "Puma",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop",
    ],
    description: "Lightweight design for explosive movements and superior ball feel.",
    specs: {
      material: "Knit upper",
      weight: "220g",
      traction: "Indoor court optimized",
    },
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    colors: ["Green", "Red"],
  },
  {
    id: 4,
    name: "Pro Touch Elite",
    brand: "Specs",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop",
    ],
    description: "Enhanced touch and comfort for extended play sessions.",
    specs: {
      material: "Premium synthetic",
      weight: "240g",
      traction: "Multi-directional grip",
    },
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ["White", "Black"],
  },
  {
    id: 5,
    name: "Flash Control",
    brand: "Ortuseight",
    price: 84.99,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=600&fit=crop",
    ],
    description: "Exceptional control and stability for technical players.",
    specs: {
      material: "Microfiber upper",
      weight: "250g",
      traction: "Flat sole design",
    },
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: ["Green", "Blue", "Black"],
  },
  {
    id: 6,
    name: "Speed Demon",
    brand: "Nike",
    price: 92.00,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop",
    ],
    description: "Built for speed with a streamlined, lightweight construction.",
    specs: {
      material: "Flyknit technology",
      weight: "215g",
      traction: "Court-specific rubber",
    },
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ["Red", "Black"],
  },
];
