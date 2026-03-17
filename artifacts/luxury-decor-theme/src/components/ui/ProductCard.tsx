import { Link } from "wouter";
import { Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group flex flex-col cursor-pointer"
    >
      <Link href={`/product/${product.id}`} className="block overflow-hidden relative aspect-[3/4] bg-muted mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        
        {/* Quick View Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <div className="bg-background/95 backdrop-blur py-3 text-center text-sm tracking-widest uppercase font-medium">
            View Details
          </div>
        </div>
      </Link>
      
      <div className="flex flex-col items-center text-center space-y-2">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{product.material}</span>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-light hover:text-primary transition-colors">{product.name}</h3>
        </Link>
        <span className="text-sm font-medium tracking-wide">{formatPrice(product.price)}</span>
      </div>
    </motion.div>
  );
}
