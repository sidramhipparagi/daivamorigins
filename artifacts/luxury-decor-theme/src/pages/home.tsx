import { Link } from "wouter";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Globe, ShieldCheck, Gem } from "lucide-react";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
        <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero.png`} 
            alt="Dhatu Luxury Brass" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background" />
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="text-white/80 uppercase tracking-[0.3em] text-sm md:text-base mb-6 block"
          >
            Heritage Indian Export
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl text-white font-light tracking-tight mb-8"
          >
            Where Ancient Craft <br/><span className="italic text-white/90">Meets Modern Luxury.</span>
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6 }}>
            <Link 
              href="/collections" 
              className="inline-flex items-center gap-4 border border-white/30 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 uppercase tracking-widest text-sm transition-all duration-300"
            >
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Products */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-4">Curated Masterpieces</h2>
            <p className="text-muted-foreground font-light max-w-md text-balance">
              Selections from our atelier, handcrafted by generational artisans.
            </p>
          </div>
          <Link href="/collections" className="group flex items-center gap-2 uppercase tracking-widest text-sm font-medium hover:text-primary transition-colors">
            View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* 3. Craftsmanship Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="aspect-square relative overflow-hidden"
          >
            <img 
              src={`${import.meta.env.BASE_URL}images/craftsmanship.png`} 
              alt="Artisan crafting copper" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="flex flex-col justify-center space-y-8"
          >
            <span className="uppercase tracking-[0.2em] text-primary text-sm">The Atelier</span>
            <h2 className="text-4xl md:text-5xl font-light leading-tight">Forged in fire. <br/>Refined by time.</h2>
            <p className="text-background/70 font-light text-lg leading-relaxed max-w-lg">
              We employ techniques that have remained unchanged for millennia. Lost-wax casting, hand-hammering, and natural oxidation create pieces that are not merely decor, but historical artifacts bridging the past and your present.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-2xl font-light mb-2">45+</h4>
                <p className="text-xs uppercase tracking-widest text-background/50">Days to craft</p>
              </div>
              <div>
                <h4 className="text-2xl font-light mb-2">3</h4>
                <p className="text-xs uppercase tracking-widest text-background/50">Generations of skill</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Quality Assurance */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light mb-6">Global Export Standards</h2>
          <p className="text-muted-foreground font-light max-w-2xl mx-auto text-balance">
            Delivering the rich heritage of Indian metallurgy to discerning clients worldwide, with absolute compromise on quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col items-center p-8 bg-card border border-border"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Gem strokeWidth={1} size={32} />
            </div>
            <h3 className="text-xl font-light mb-3">Authentic Materials</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Certified pure copper, virgin brass, and museum-grade bronze sourced responsibly.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center p-8 bg-card border border-border"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <ShieldCheck strokeWidth={1} size={32} />
            </div>
            <h3 className="text-xl font-light mb-3">Secure Packaging</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Custom-molded foam interiors and robust wooden crating ensure pristine arrival.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center p-8 bg-card border border-border"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Globe strokeWidth={1} size={32} />
            </div>
            <h3 className="text-xl font-light mb-3">Worldwide Shipping</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Fully insured, trackable air freight directly from our workshops to your doorstep.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* 5. Packaging Image Break */}
      <section className="h-[60vh] relative">
         <img 
            src={`${import.meta.env.BASE_URL}images/packaging.png`} 
            alt="Luxury Packaging" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
             <div className="bg-background/90 backdrop-blur p-12 text-center max-w-md m-4">
                <h3 className="text-2xl font-light mb-4">The Unboxing Experience</h3>
                <p className="text-muted-foreground font-light text-sm text-balance">Every artifact is enveloped in luxury, reflecting the value of the masterpiece within.</p>
             </div>
          </div>
      </section>
    </div>
  );
}
