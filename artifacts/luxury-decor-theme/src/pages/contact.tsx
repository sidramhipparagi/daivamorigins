import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Info */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl md:text-5xl font-light mb-6">Get in Touch</h1>
          <p className="text-muted-foreground font-light mb-12 max-w-md text-lg">
            For bespoke commissions, wholesale export inquiries, or questions regarding our collection, our concierge team is at your service.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-primary shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h4 className="font-medium tracking-widest uppercase text-sm mb-2">Atelier & Headquarters</h4>
                <p className="text-muted-foreground font-light">14 Shilpgram, Jhotwara<br/>Jaipur, Rajasthan 302012<br/>India</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <Mail className="text-primary shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h4 className="font-medium tracking-widest uppercase text-sm mb-2">Email</h4>
                <a href="mailto:exports@dhatucraft.com" className="text-muted-foreground font-light hover:text-primary transition-colors">exports@dhatucraft.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-primary shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h4 className="font-medium tracking-widest uppercase text-sm mb-2">Phone</h4>
                <p className="text-muted-foreground font-light">+91 141 4567890<br/><span className="text-xs">Mon-Sat, 10am - 6pm IST</span></p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <form className="bg-card p-8 md:p-12 border border-border" onSubmit={e => e.preventDefault()}>
            <h3 className="text-2xl font-light mb-8 pb-4 border-b border-border">Send an Inquiry</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">First Name</label>
                  <input type="text" className="w-full bg-background border border-border p-3 outline-none focus:border-primary transition-colors font-light" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Last Name</label>
                  <input type="text" className="w-full bg-background border border-border p-3 outline-none focus:border-primary transition-colors font-light" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</label>
                <input type="email" className="w-full bg-background border border-border p-3 outline-none focus:border-primary transition-colors font-light" required />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Inquiry Type</label>
                <select className="w-full bg-background border border-border p-3 outline-none focus:border-primary transition-colors font-light appearance-none rounded-none">
                  <option>General Support</option>
                  <option>Export / Wholesale</option>
                  <option>Custom Commission</option>
                  <option>Press / Media</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea rows={5} className="w-full bg-background border border-border p-3 outline-none focus:border-primary transition-colors font-light resize-none" required></textarea>
              </div>

              <button type="submit" className="w-full bg-foreground text-background py-4 uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 mt-4">
                Submit Inquiry
              </button>
            </div>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
