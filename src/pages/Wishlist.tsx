import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const Wishlist = () => {
  const { wishlist } = useWishlist();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <main className="pt-24 min-h-screen flex flex-col items-center justify-center">
        <Heart className="w-16 h-16 text-muted-foreground mb-4" />
        <h1 className="font-display text-2xl font-bold mb-2">Liste de souhaits vide</h1>
        <p className="text-muted-foreground mb-6">Sauvegardez vos pièces préférées pour plus tard.</p>
        <Button asChild className="bg-gradient-gold text-primary-foreground">
          <Link to="/boutique">Explorer la boutique</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-4xl font-bold mb-2">Mes Favoris</h1>
        <p className="text-muted-foreground mb-10">{wishlistProducts.length} article{wishlistProducts.length > 1 ? "s" : ""}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Wishlist;
