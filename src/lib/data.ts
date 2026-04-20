export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Conjunto Lace Noir",
    description: "Un conjunto de dos piezas en encaje francés negro. Delicado, romántico y diseñado para realzar tu figura con elegancia.",
    price: 189.00,
    image: "https://images.unsplash.com/photo-1620310243007-88229dc4f0de?q=80&w=800&auto=format&fit=crop",
    category: "Conjuntos",
  },
  {
    id: "2",
    name: "Bralette de Seda",
    description: "Suavidad incomparable en un bralette de seda pura tono champagne. Sin aros, máximo confort.",
    price: 125.00,
    image: "https://images.unsplash.com/photo-1582236940822-4467d01867c2?q=80&w=800&auto=format&fit=crop",
    category: "Lencería Fina",
  },
  {
    id: "3",
    name: "Bata Satinada",
    description: "Bata larga de satén sedoso con detalles de encaje en las mangas. Perfecta para tus mañanas o noches especiales.",
    price: 210.00,
    image: "https://images.unsplash.com/photo-1563294819-ea9bb5dc352f?q=80&w=800&auto=format&fit=crop",
    category: "Ropa de Dormir",
  },
  {
    id: "4",
    name: "Body Illusion",
    description: "Body asimétrico con transparencias y bordados florales. Una pieza statement para usar en la intimidad o como exterior.",
    price: 165.00,
    image: "https://images.unsplash.com/photo-1596541604085-f55a1df47a46?q=80&w=800&auto=format&fit=crop",
    category: "Bodys",
  },
  {
    id: "5",
    name: "Corset Vintage",
    description: "Corset estructurado con varillas flexibles y copa armada. Inspirado en el romanticismo clásico.",
    price: 245.00,
    image: "https://images.unsplash.com/photo-1520626337972-04ce0fc669e4?q=80&w=800&auto=format&fit=crop",
    category: "Corsets",
  },
  {
    id: "6",
    name: "Conjunto Ruby",
    description: "Apasiónate con nuestro conjunto en tono rojo vino, detalles de terciopelo y un calce perfecto.",
    price: 175.00,
    image: "https://images.unsplash.com/photo-1616839517596-f94d07d1cf74?q=80&w=800&auto=format&fit=crop",
    category: "Conjuntos",
  }
];
