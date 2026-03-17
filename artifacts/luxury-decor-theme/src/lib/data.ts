export type Material = "Brass" | "Copper" | "Bronze";

export interface Product {
  id: string;
  name: string;
  material: Material;
  price: number;
  description: string;
  dimensions: string;
  weight: string;
  image: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "p-1",
    name: "Nataraja Divine Dancer",
    material: "Bronze",
    price: 1250,
    description: "An exquisite lost-wax cast bronze statue of Lord Shiva as Nataraja. Handcrafted by master artisans in Tamil Nadu, this piece captures the dynamic energy of the cosmic dance with unparalleled detailing in the arch and adornments.",
    dimensions: "24\" H x 18\" W x 8\" D",
    weight: "12 kg",
    // brass shiva statue
    image: "https://images.unsplash.com/photo-1601314115160-5a33118a803e?q=80&w=1000&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "p-2",
    name: "Antique Hand-hammered Urli",
    material: "Brass",
    price: 450,
    description: "Traditional South Indian Urli bowl, masterfully hand-hammered from solid brass. Perfect for floating flower arrangements or as a standalone architectural centerpiece. Develops a beautiful natural patina over time.",
    dimensions: "16\" Diameter x 6\" H",
    weight: "4.5 kg",
    // brass bowl decor
    image: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=1000&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "p-3",
    name: "Lotus Temple Bells",
    material: "Brass",
    price: 280,
    description: "A set of three graduated temple bells featuring intricate lotus motifs. Cast using traditional sand-molding techniques, producing a resonant, clear, and sustained chime.",
    dimensions: "Variable (Tallest 12\" H)",
    weight: "3 kg (Set)",
    // temple bells
    image: "https://images.unsplash.com/photo-1617478755490-e21232a5eeaf?q=80&w=1000&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "p-4",
    name: "Ayurvedic Water Dispenser",
    material: "Copper",
    price: 320,
    description: "Premium pure copper water dispenser (Matka) with a fitted brass spigot. Seamlessly blends ancient Ayurvedic wellness traditions with modern minimalist luxury dining aesthetics.",
    dimensions: "14\" H x 8\" Diameter",
    weight: "2.2 kg",
    // copper vessel
    image: "https://images.unsplash.com/photo-1615801373573-0db1f855d9b1?q=80&w=1000&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "p-5",
    name: "Ganesha Serenity Sculpture",
    material: "Brass",
    price: 890,
    description: "A serene depiction of Lord Ganesha in a seated posture. The antique two-tone finish highlights the intricate jewelry and traditional draping. A hallmark of luxury Indian export craftsmanship.",
    dimensions: "18\" H x 12\" W x 10\" D",
    weight: "9 kg",
    // ganesha statue
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "p-6",
    name: "Minimalist Infinity Loop",
    material: "Bronze",
    price: 650,
    description: "A contemporary take on traditional metal casting. This abstract infinity loop sculpture features a highly polished finish contrasting with raw textured inner curves.",
    dimensions: "15\" H x 10\" W x 6\" D",
    weight: "5 kg",
    // abstract bronze sculpture
    image: "https://images.unsplash.com/photo-1616853820464-16a70e7e1bb7?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "p-7",
    name: "Peacock Diya Set",
    material: "Brass",
    price: 180,
    description: "Pair of traditional oil lamps (Diyas) crowned with elegantly sculpted peacocks. Perfect for adding a warm, ambient glow to luxury living spaces.",
    dimensions: "8\" H x 4\" W (Each)",
    weight: "1.5 kg (Set)",
    // brass diya
    image: "https://images.unsplash.com/photo-1574853051786-905786eb74a6?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "p-8",
    name: "Oxidized Copper Vase",
    material: "Copper",
    price: 410,
    description: "Tall floor vase featuring a deliberate, artist-controlled verdigris oxidation pattern over solid copper. Each piece has a completely unique surface map.",
    dimensions: "28\" H x 9\" Diameter",
    weight: "4 kg",
    // copper vase
    image: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=1000&auto=format&fit=crop",
  }
];

export const getProduct = (id: string) => products.find(p => p.id === id);
