import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, Gem } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const featuredProducts = products.filter((p) => p.featured);
const newArrivals = products.filter((p) => p.newArrival);

const features = [
  { icon: Truck, title: "Livraison Offerte", desc: "À partir de 10000f d'achat" },
  { icon: Shield, title: "Paiement Sécurisé", desc: "Transactions 100% protégées" },
  { icon: Gem, title: "Qualité Premium", desc: "Matériaux d'exception" },
];

const Index = () => (
  <main>
    <HeroSection />

    {/* Features */}
    <section className="border-y border-border bg-card/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-4 justify-center"
            >
              <f.icon className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-foreground">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Featured */}
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-primary text-xs uppercase tracking-[0.3em] font-medium mb-2">Sélection</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Nos Coups de Cœur</h2>
        </div>
        <Link to="/boutique" className="hidden md:flex items-center gap-2 text-sm text-primary hover:underline">
          Voir tout <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {featuredProducts.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>

    {/* Banner */}
    <section className="relative h-[50vh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=80"
        alt="Collection spéciale"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-background/70 flex items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-lg px-4"
        >
          <p className="text-primary text-xs uppercase tracking-[0.3em] mb-3">Édition Limitée</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Collection <span className="text-gradient-gold">Capsule</span>
          </h2>
          <p className="text-muted-foreground mb-6">
            Des pièces uniques en quantité limitée, conçues pour les passionnés d'élégance.
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-6 py-3 text-sm font-semibold tracking-wider uppercase rounded-lg hover:opacity-90 transition-opacity"
          >
            Découvrir <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>

    {/* New Arrivals */}
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-primary text-xs uppercase tracking-[0.3em] font-medium mb-2">Fraîchement arrivé</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Nouveautés</h2>
        </div>
        <Link to="/nouveautes" className="hidden md:flex items-center gap-2 text-sm text-primary hover:underline">
          Voir tout <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {newArrivals.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  </main>
);

export default Index;
