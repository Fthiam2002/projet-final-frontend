import { motion } from "framer-motion";

const About = () => (
  <main className="pt-24 pb-16">
    <div className="container mx-auto px-4 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-primary text-xs uppercase tracking-[0.3em] font-medium mb-2">Notre histoire</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-8">À Propos de <span className="text-gradient-gold">FADYLUXE</span></h1>
        <div className="aspect-video rounded-xl overflow-hidden mb-10 bg-secondary">
          <img
            src="/images/atelier.jpg"
            alt="Atelier FADYLUXE"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground leading-relaxed">
          <p>
            Inspirée par la vision de Fady , FADYLUXE est née d'un rêve : célébrer la beauté de la femme africaine
            à travers une mode moderne, audacieuse et raffinée. Chaque création porte en elle l'héritage culturel
            d'un continent riche et vibrant.
          </p>
          <p>
            Nos collections mêlent tissus wax, bogolan et soie avec des coupes contemporaines pour créer des pièces
            uniques qui subliment la féminité. Des robes majestueuses aux accessoires précieux, chaque détail est
            pensé avec amour et savoir-faire artisanal.
          </p>
          <p>
            FADYLUXE, c'est plus qu'une marque — c'est un mouvement qui valorise l'élégance africaine sur la scèn
            internationale, tout en soutenant les artisans locaux et en promouvant une mode éthique et durable.
          </p>
        </div>
      </motion.div>
    </div>
  </main>
);

export default About;
