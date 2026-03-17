import { useCart } from "@/store/use-cart";
import { Link } from "wouter";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";
import { Trash2, ChevronRight } from "lucide-react";

export default function Cart() {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 max-w-3xl mx-auto text-center flex flex-col items-center">
        <h1 className="text-4xl font-light mb-6">Your Atelier Cart</h1>
        <div className="w-16 h-[1px] bg-border mb-8" />
        <p className="text-muted-foreground font-light mb-12">Your cart is currently empty. Discover our handcrafted masterpieces.</p>
        <Link href="/collections" className="border border-border px-8 py-4 uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-colors inline-flex items-center gap-2">
          Explore Collection <ChevronRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h1 className="text-4xl font-light mb-12">Your Atelier Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Cart Items */}
        <div className="flex-1 w-full">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
            <div className="col-span-6">Artifact</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
            <div className="col-span-1"></div>
          </div>

          <div className="space-y-8 md:space-y-0">
            {items.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                key={item.id} 
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-6 border-b border-border"
              >
                <div className="col-span-1 md:col-span-6 flex items-center gap-6">
                  <div className="w-24 h-32 bg-muted shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">{item.name}</h3>
                    <p className="text-sm text-muted-foreground tracking-widest uppercase">{item.material}</p>
                    <p className="text-sm mt-2 md:hidden">{formatPrice(item.price)}</p>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                  <div className="border border-border flex items-center w-24">
                    <button className="px-3 py-2 hover:bg-muted" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span className="flex-1 text-center text-sm">{item.quantity}</span>
                    <button className="px-3 py-2 hover:bg-muted" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>

                <div className="hidden md:block col-span-3 text-right font-medium">
                  {formatPrice(item.price * item.quantity)}
                </div>

                <div className="col-span-1 flex justify-end md:justify-center">
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-2"
                  >
                    <Trash2 size={18} strokeWidth={1.5} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 shrink-0 bg-card border border-border p-8 h-fit sticky top-32">
          <h2 className="text-xl font-light mb-6 pb-4 border-b border-border">Order Summary</h2>
          
          <div className="space-y-4 mb-6 text-sm font-light">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping (Export)</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxes/Customs</span>
              <span>DDU (Unpaid)</span>
            </div>
          </div>

          <div className="flex justify-between items-end border-t border-border pt-6 mb-8">
            <span className="font-medium">Total</span>
            <span className="text-2xl font-light">{formatPrice(total)}</span>
          </div>

          <button className="w-full bg-foreground text-background py-4 uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            Proceed to Checkout
          </button>
          
          <p className="text-xs text-center text-muted-foreground mt-4 font-light">
            Secure encryption. International cards accepted.
          </p>
        </div>
      </div>
    </div>
  );
}
