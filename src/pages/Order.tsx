import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import API from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Check, X } from "lucide-react";

interface Order {
  _id: string;
  orderItems: Array<{
    name: string;
    qty: number;
    image: string;
    price: number;
  }>;
  shippingAddress: {
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  deliveredAt?: string;
  createdAt: string;
}

const Order = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await API.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: error.response?.data?.message || "Erreur lors du chargement de la commande",
          variant: "destructive",
        });
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, user, navigate, toast]);

  if (loading) return <div className="pt-24 pb-16 text-center">Chargement...</div>;
  if (!order) return <div className="pt-24 pb-16 text-center">Commande introuvable</div>;

  return (
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-10">Détails de la Commande</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Order Items */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Articles commandés</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.orderItems.map((item, i) => (
                  <div key={i} className="flex gap-4 pb-4 border-b last:border-b-0">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-muted-foreground">Quantité: {item.qty}</p>
                      <p className="font-semibold">${item.price.toFixed(2)} x {item.qty}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Adresse de livraison</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.postalCode} {order.shippingAddress.city}</p>
                <p>{order.shippingAddress.country}</p>
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>N° Commande</span>
                  <span className="font-mono text-sm">{order._id.slice(-8)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date</span>
                  <span>{new Date(order.createdAt).toLocaleDateString("fr-FR")}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span>Total</span>
                    <span className="font-bold">${order.totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="flex items-center gap-2 p-3 bg-secondary rounded">
                    {order.isPaid ? (
                      <>
                        <Check className="w-5 h-5 text-green-600" />
                        <span>Paiement effectué</span>
                      </>
                    ) : (
                      <>
                        <X className="w-5 h-5 text-red-600" />
                        <span>En attente de paiement</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-secondary rounded">
                    {order.isDelivered ? (
                      <>
                        <Check className="w-5 h-5 text-green-600" />
                        <span>Livré</span>
                      </>
                    ) : (
                      <>
                        <X className="w-5 h-5 text-orange-600" />
                        <span>En préparation</span>
                      </>
                    )}
                  </div>
                </div>

                <Button className="w-full mt-4" onClick={() => navigate("/")}>
                  Retour à l'accueil
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Order;
