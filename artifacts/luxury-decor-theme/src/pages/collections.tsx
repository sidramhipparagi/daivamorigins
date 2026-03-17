import { useState } from "react";
import { products, Material } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState<Material | "All">("All");

  const filteredProducts = activeFilter === "All" 
    ? products 
    : products.filter(p => p.material === activeFilter);

  const filters: (Material | "All")[] = ["All", "Brass", "Copper", "Bronze"];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16 md:mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-light mb-6"
        >
          The Complete Collection
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-muted-foreground max-w-2xl mx-auto text-lg font-light text-balance"
        >
          Explore our full range of handcrafted metal artifacts, sorted by their core elemental material.
        </motion.p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
        {filters.map((filter, i) => (
          <motion.button
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (i*0.1) }}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`uppercase tracking-widest text-sm pb-2 border-b-2 transition-all duration-300 ${
              activeFilter === filter 
                ? "border-primary text-foreground font-medium" 
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {filter}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i % 4} />
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProducts.length === 0 && (
         <div className="text-center py-24 text-muted-foreground font-light">
           No products found in this category.
         </div>
      )}
    </div>
  );
}
