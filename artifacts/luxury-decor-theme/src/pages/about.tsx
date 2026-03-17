import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 text-center mb-24">
        <motion.span 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="uppercase tracking-[0.3em] text-primary text-sm mb-4 block"
        >
          Our Heritage
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-light leading-tight"
        >
          Preserving the Soul of <br/> Indian Metallurgy.
        </motion.h1>
      </div>

      <div className="w-full aspect-[21/9] bg-muted mb-24 overflow-hidden relative">
        <motion.img 
           initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }}
           // workshop
           src="https://images.unsplash.com/photo-1510006851064-e6056cd0e3a8?q=80&w=2000&auto=format&fit=crop"
           alt="Brass Workshop" 
           className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 prose prose-neutral prose-lg font-light leading-relaxed text-muted-foreground">
        <p className="text-foreground text-xl md:text-2xl text-balance mb-8">
          Dhatu was born from a singular vision: to elevate traditional Indian metalcraft from regional markets to global luxury interiors, without compromising the integrity of the artisans.
        </p>
        <p>
          Based in Jaipur, Rajasthan, our atelier works with a selective collective of master craftsmen—individuals whose families have been casting brass, shaping copper, and pouring bronze for over three generations. The techniques they use are not taught in modern schools; they are inherited, felt by hand, and measured by eye.
        </p>
        <p>
          In a world increasingly dominated by mass production and planned obsolescence, we offer the antidote. Every piece in our collection is painstakingly handmade. The slight variations in patina, the subtle marks of the hammer, the microscopic asymmetry—these are not flaws. They are the signature of human touch, making every single Dhatu artifact entirely unique.
        </p>
        <h2 className="font-light text-foreground mt-16 mb-8 text-3xl">The Process</h2>
        <p>
          Our most intricate sculptures utilize the ancient <em>cire perdue</em> (lost-wax) casting method. An artist sculpts the piece in beeswax, encases it in a specific mixture of clay and river sand, and fires it. The wax melts away, leaving a perfect negative space into which molten bronze or brass is poured. Once cooled, the mold is broken—meaning the mold can only be used once. 
        </p>
        <p>
          This commitment to authenticity is why our production times are measured in weeks, not hours. It is slow, deliberate, and fiercely uncompromising.
        </p>
      </div>
    </div>
  );
}
