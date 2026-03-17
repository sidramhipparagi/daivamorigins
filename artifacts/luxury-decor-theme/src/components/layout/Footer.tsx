import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-24">
        
        {/* Brand */}
        <div className="col-span-1 lg:col-span-1">
          <Link href="/">
            <span className="font-display text-3xl tracking-[0.2em] font-light inline-block mb-6">DHATU</span>
          </Link>
          <p className="text-white/60 font-light leading-relaxed max-w-sm">
            Where Ancient Craft Meets Modern Luxury. Premium handcrafted metal decor exported worldwide from the heart of Rajasthan, India.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm tracking-widest uppercase mb-8 text-white/40">Collections</h4>
          <ul className="space-y-4 font-light text-white/80">
            <li><Link href="/collections" className="hover:text-primary transition-colors">Brass Deities</Link></li>
            <li><Link href="/collections" className="hover:text-primary transition-colors">Copper Vessels</Link></li>
            <li><Link href="/collections" className="hover:text-primary transition-colors">Bronze Sculptures</Link></li>
            <li><Link href="/collections" className="hover:text-primary transition-colors">Temple Decor</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-sm tracking-widest uppercase mb-8 text-white/40">Legal</h4>
          <ul className="space-y-4 font-light text-white/80">
            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
            <li><Link href="/refund-policy" className="hover:text-primary transition-colors">Refund Policy</Link></li>
            <li><Link href="/shipping-policy" className="hover:text-primary transition-colors">Shipping Info</Link></li>
          </ul>
        </div>

        {/* Contact/Newsletter */}
        <div>
          <h4 className="text-sm tracking-widest uppercase mb-8 text-white/40">Join The Atelier</h4>
          <p className="text-white/60 font-light mb-6">Subscribe for exclusive releases and private commissions.</p>
          <form className="relative border-b border-white/30 pb-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent w-full outline-none font-light placeholder:text-white/30 text-white pr-10"
            />
            <button type="submit" className="absolute right-0 top-0 bottom-2 text-white/50 hover:text-white transition-colors">
              <ArrowRight size={20} strokeWidth={1} />
            </button>
          </form>
          <div className="mt-8 pt-8 border-t border-white/10 text-white/60 font-light">
            <p>exports@dhatucraft.com</p>
            <p className="mt-2">+91 141 4567890</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs tracking-wider text-white/30 font-light pt-8 border-t border-white/10">
        <p>© {new Date().getFullYear()} Dhatu Craft Exports. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>INR / USD</span>
          <span>Worldwide Shipping</span>
        </div>
      </div>
    </footer>
  );
}
