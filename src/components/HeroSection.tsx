import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=80"
        alt="Collection FADYLUXE"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary text-sm uppercase tracking-[0.3em] font-medium mb-4"
        >
          Collection Africaine 2026
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          La Beauté
          <br />
          <span className="text-gradient-gold">Africaine</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-muted-foreground text-lg mb-8 leading-relaxed"
        >
          Découvrez nos créations uniques mêlant savoir-faire artisanal africain
          et design contemporain. Chaque pièce célèbre la femme moderne.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4"
        >
          <Button asChild className="bg-gradient-gold text-primary-foreground px-8 py-6 text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity">
            <Link to="/boutique">
              Explorer la collection
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
