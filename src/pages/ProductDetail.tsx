import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star, ArrowLeft, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import API from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await API.get(`/products/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  if (isLoading) return <div className="pt-24 pb-16 text-center">Chargement...</div>;
  if (error || !product) {
    return (
      <div className="pt-24 text-center min-h-screen flex flex-col items-center justify-center">
        <p className="text-muted-foreground text-lg mb-4">Produit introuvable</p>
        <Link to="/boutique" className="text-primary hover:underline">Retour à la boutique</Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product._id);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product, selectedSize ?? undefined, selectedColor ?? undefined);
    toast({ title: "Ajouté au panier", description: `${qty}x ${product.name}` });
  };

  return (
    <main className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        <Link to="/boutique" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4" /> Retour
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="aspect-[3/4] rounded-xl overflow-hidden bg-secondary">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col justify-center">
            <p className="text-primary text-xs uppercase tracking-[0.3em] mb-2">{product.category}</p>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-muted-foreground text-sm">({product.numReviews} avis)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-primary">{product.price} F</span>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

            {/* Quantity + Actions */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-border rounded-lg">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 text-muted-foreground hover:text-foreground">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-medium">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3 text-muted-foreground hover:text-foreground">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleAdd} className="flex-1 bg-gradient-gold text-primary-foreground py-6 text-sm font-semibold uppercase tracking-wider hover:opacity-90">
                <ShoppingBag className="w-4 h-4 mr-2" /> Ajouter au panier
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  toggleWishlist(product._id);
                  toast({ title: wishlisted ? "Retiré des favoris" : "Ajouté aux favoris" });
                }}
                className="py-6 border-border"
              >
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-primary text-primary" : ""}`} />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
