import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t border-border mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/favicon.png" alt="FADYLUXE" className="w-7 h-7" loading="lazy" />
            <h3 className="font-display text-xl font-bold text-gradient-gold">FADYLUXE</h3>
          </div>
          <div><p className="text-sm text-muted-foreground leading-relaxed">
            Mode féminine moderne inspirée de l'élégance africaine. Robes, tops, sacs et accessoires d'exception, parfums de qualite.
          </p></div>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wider">Boutique</h4>
          <div className="flex flex-col gap-2">
            <Link to="/boutique" className="text-sm text-muted-foreground hover:text-primary transition-colors">Toutes les collections</Link>
            <Link to="/nouveautes" className="text-sm text-muted-foreground hover:text-primary transition-colors">Nouveautés</Link>
            <Link to="/boutique" className="text-sm text-muted-foreground hover:text-primary transition-colors">Promotions</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wider">Aide</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Livraison & Retours</span>
            <span className="text-sm text-muted-foreground">Guide des tailles</span>
            <span className="text-sm text-muted-foreground">FAQ</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wider">Contact</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">contact@fadyluxe.com</span>
            <span className="text-sm text-muted-foreground">+33 323 45 67 </span>
          </div>
        </div>
      </div>
      <div className="border-t border-border mt-8 pt-8 text-center">
        <p className="text-xs text-muted-foreground">© 2026 FADYLUXE. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
