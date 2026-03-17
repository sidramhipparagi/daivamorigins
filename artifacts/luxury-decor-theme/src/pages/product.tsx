import { useParams, Link } from "wouter";
import { getProduct } from "@/lib/data";
import { useCart } from "@/store/use-cart";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, Truck, Shield, Ruler } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProduct(id || "");
  const addItem = useCart(state => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32">
        <h1 className="text-4xl font-light mb-4">Artifact Not Found</h1>
        <p className="text-muted-foreground mb-8">The requested piece is no longer available in our collection.</p>
        <Link href="/collections" className="border border-border px-8 py-3 uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-colors">
          Return to Collections
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast({
      title: "Added to Atelier Cart",
      description: `${quantity}x ${product.name} has been added.`,
      className: "bg-background border-border rounded-none",
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-8">
          <Link href="/collections" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground tracking-widest uppercase transition-colors">
            <ChevronLeft size={16} className="mr-2" /> Back to Collection
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-24">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="aspect-[4/5] bg-muted relative overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col pt-4 lg:pt-12"
          >
            <span className="uppercase tracking-[0.2em] text-primary text-sm mb-4 block">
              Solid {product.material}
            </span>
            <h1 className="text-4xl md:text-5xl font-light mb-6">{product.name}</h1>
            <p className="text-2xl font-light tracking-wide mb-8 border-b border-border pb-8">
              {formatPrice(product.price)}
            </p>
            
            <div className="prose prose-neutral max-w-none mb-10 font-light text-muted-foreground leading-relaxed">
              <p>{product.description}</p>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-6 mb-12 py-6 border-y border-border">
              <div>
                <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Dimensions</span>
                <span className="font-medium text-sm">{product.dimensions}</span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Weight</span>
                <span className="font-medium text-sm">{product.weight}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-12">
              <div className="border border-border flex items-center w-32">
                <button 
                  className="px-4 py-4 hover:bg-muted transition-colors text-lg"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >-</button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button 
                  className="px-4 py-4 hover:bg-muted transition-colors text-lg"
                  onClick={() => setQuantity(q => q + 1)}
                >+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-foreground text-background uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Add to Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-sm font-light text-muted-foreground">
                <Truck className="shrink-0 mt-0.5" size={18} />
                <p>Express Worldwide Shipping via DHL/FedEx. Dispatches in 3-5 business days.</p>
              </div>
              <div className="flex items-start gap-4 text-sm font-light text-muted-foreground">
                <Shield className="shrink-0 mt-0.5" size={18} />
                <p>Secure export packaging with authenticity certificate included.</p>
              </div>
              <div className="flex items-start gap-4 text-sm font-light text-muted-foreground">
                <Ruler className="shrink-0 mt-0.5" size={18} />
                <p>Due to handcrafted nature, dimensions may vary slightly (± 1 inch).</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
