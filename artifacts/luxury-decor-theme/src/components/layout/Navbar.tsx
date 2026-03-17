import { Link, useRoute } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/store/use-cart";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = useCart((state) => state.itemCount);
  const [isHome] = useRoute("/");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  const [currentPath] = useRoute("/:path*");
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const isTransparent = isHome && !isScrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
          isTransparent
            ? "bg-transparent text-white py-6"
            : "bg-background/95 backdrop-blur-md text-foreground py-4 border-border shadow-sm"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 -ml-2 text-current"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase">
            {navLinks.slice(0, 2).map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className="hover:text-primary transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
            <span className="font-display text-2xl md:text-3xl tracking-[0.2em] font-light">DHATU</span>
          </Link>

          {/* Right Nav */}
          <div className="flex items-center space-x-6 md:space-x-8 text-sm tracking-widest uppercase">
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.slice(2).map((link) => (
                 <Link 
                  key={link.href} 
                  href={link.href}
                  className="hover:text-primary transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>
            
            <Link href="/cart" className="flex items-center gap-2 hover:text-primary transition-colors group relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 pb-6 flex flex-col h-screen"
          >
            <nav className="flex flex-col space-y-8 mt-12 text-2xl font-light tracking-wider">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="border-b border-border pb-4 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pb-12">
              <p className="text-sm text-muted-foreground uppercase tracking-widest mb-4">Export Enquiries</p>
              <a href="mailto:exports@dhatucraft.com" className="text-lg hover:text-primary">exports@dhatucraft.com</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
