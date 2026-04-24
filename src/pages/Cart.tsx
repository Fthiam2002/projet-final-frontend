import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import API from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
    paymentMethod: "card",
  });

  const shippingPrice = totalPrice >= 100 ? 0 : 9.9;
  const taxPrice = totalPrice * 0.1;
  const finalTotal = totalPrice + taxPrice + shippingPrice;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    if (!formData.address || !formData.city || !formData.postalCode || !formData.country) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs d'adresse",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        orderItems: items.map((item) => ({
          name: item.product.name,
          qty: item.quantity,
          image: item.product.image,
          price: item.product.price,
          product: item.product._id,
        })),
        shippingAddress: formData,
        paymentMethod: formData.paymentMethod,
        itemsPrice: totalPrice,
        taxPrice: taxPrice,
        shippingPrice: shippingPrice,
        totalPrice: finalTotal,
      };

      const res = await API.post("/orders", orderData);
      
      toast({
        title: "Succès",
        description: "Commande créée avec succès !",
      });
      
      clearCart();
      navigate(`/order/${res.data._id}`);
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Erreur lors de la commande",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="pt-24 min-h-screen flex flex-col items-center justify-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
        <h1 className="font-display text-2xl font-bold mb-2">Votre panier est vide</h1>
        <p className="text-muted-foreground mb-6">Explorez notre collection pour trouver des pièces uniques.</p>
        <Button asChild className="bg-gradient-gold text-primary-foreground">
          <Link to="/boutique">Continuer mes achats</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-4xl font-bold mb-10">Mon Panier</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl p-4 flex gap-4"
              >
                <Link to={`/produit/${item.product._id}`} className="w-24 h-28 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/produit/${item.product._id}`} className="font-medium hover:text-primary transition-colors line-clamp-1">{item.product.name}</Link>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.size && `Taille: ${item.size}`} {item.color && `· ${item.color}`}
                  </p>
                  <p className="text-primary font-semibold mt-2">${item.product.price}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-border rounded-lg">
                      <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)} className="p-2">
                        <Minus className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                      <span className="px-3 text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)} className="p-2">
                        <Plus className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.product._id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="glass-card rounded-xl p-6 h-fit sticky top-24">
            <h2 className="font-display text-xl font-bold mb-6">Récapitulatif</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Sous-total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Taxe (10%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Livraison</span>
                <span>{shippingPrice === 0 ? "Offerte" : `$${shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-primary">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
            
            {!showCheckout ? (
              <>
                <Button onClick={() => setShowCheckout(true)} className="w-full mt-6 bg-gradient-gold text-primary-foreground py-6 font-semibold uppercase tracking-wider hover:opacity-90">
                  Passer commande <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Link to="/boutique" className="block text-center text-sm text-muted-foreground hover:text-primary mt-4">
                  Continuer mes achats
                </Link>
              </>
            ) : (
              <form onSubmit={handleCheckout} className="mt-6 space-y-3">
                <div>
                  <Label className="text-xs">Adresse</Label>
                  <Input
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Votre adresse"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Ville</Label>
                  <Input
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Votre ville"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Code postal</Label>
                  <Input
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    placeholder="Votre code postal"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs">Pays</Label>
                  <Input
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Votre pays"
                    required
                  />
                </div>
                <div className="border-t pt-3 flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowCheckout(false)}
                    className="flex-1"
                  >
                    Annuler
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="flex-1 bg-gradient-gold text-primary-foreground"
                  >
                    {loading ? "Traitement..." : "Confirmer"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
