import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  countInStock: number;
}

interface Order {
  _id: string;
  user: { email: string };
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
}

const AdminDashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        API.get("/products"),
        API.get("/orders"),
      ]);
      setProducts(productsRes.data.products || productsRes.data);
      setOrders(ordersRes.data);
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de charger les données admin",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateProduct = async () => {
    setLoading(true);
    try {
      const res = await API.post("/products", {});
      setProducts([res.data, ...products]);
      setEditingProduct(res.data);
      toast({
        title: "Produit créé",
        description: "Un produit temporaire a été créé. Modifiez-le maintenant.",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de créer le produit",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?")) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter((product) => product._id !== id));
      toast({
        title: "Produit supprimé",
        description: "Le produit a été retiré avec succès.",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de supprimer le produit",
        variant: "destructive",
      });
    }
  };

  const handleSaveProduct = async () => {
    if (!editingProduct) return;
    setLoading(true);
    try {
      const res = await API.put(`/products/${editingProduct._id}`, editingProduct);
      setProducts(products.map((product) => (product._id === res.data._id ? res.data : product)));
      setEditingProduct(null);
      toast({
        title: "Produit mis à jour",
        description: "Les modifications ont été enregistrées.",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de mettre à jour le produit",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApproveOrder = async (id: string) => {
    try {
      const res = await API.put(`/orders/${id}/deliver`);
      setOrders(orders.map((order) => (order._id === res.data._id ? res.data : order)));
      toast({
        title: "Commande approuvée",
        description: "La commande a été marquée comme livrée.",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible d'approuver la commande",
        variant: "destructive",
      });
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette commande ?")) return;
    try {
      await API.delete(`/orders/${id}`);
      setOrders(orders.filter((order) => order._id !== id));
      toast({
        title: "Commande supprimée",
        description: "La commande a été supprimée.",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de supprimer la commande",
        variant: "destructive",
      });
    }
  };

  return (
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4 space-y-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">Administration</h1>
            <p className="text-muted-foreground mt-2">Ajoutez, modifiez ou supprimez des produits et approuvez les commandes.</p>
          </div>
          <Button onClick={handleCreateProduct} disabled={loading}>
            Ajouter un produit
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Produits</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>${product.price.toFixed(2)}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.countInStock}</TableCell>
                    <TableCell className="space-x-2">
                      <Button size="sm" variant="outline" onClick={() => setEditingProduct(product)}>
                        Modifier
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDeleteProduct(product._id)}>
                        Supprimer
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {editingProduct && (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Input
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  placeholder="Nom du produit"
                />
                <Input
                  type="number"
                  value={editingProduct.price}
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                  placeholder="Prix"
                />
                <Input
                  value={editingProduct.category}
                  onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                  placeholder="Catégorie"
                />
                <Input
                  value={editingProduct.brand}
                  onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                  placeholder="Marque"
                />
                <Input
                  type="number"
                  value={editingProduct.countInStock}
                  onChange={(e) => setEditingProduct({ ...editingProduct, countInStock: Number(e.target.value) })}
                  placeholder="Stock"
                />
                <div className="flex items-end gap-2">
                  <Button onClick={handleSaveProduct} disabled={loading}>
                    Enregistrer
                  </Button>
                  <Button variant="outline" onClick={() => setEditingProduct(null)}>
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Commandes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Paiement</TableHead>
                  <TableHead>Livraison</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order._id}>
                    <TableCell>{order._id.slice(-8)}</TableCell>
                    <TableCell>{order.user?.email || "-"}</TableCell>
                    <TableCell>${order.totalPrice.toFixed(2)}</TableCell>
                    <TableCell>{order.isPaid ? "Oui" : "Non"}</TableCell>
                    <TableCell>{order.isDelivered ? "Livrée" : "En attente"}</TableCell>
                    <TableCell className="space-x-2">
                      <Button size="sm" onClick={() => navigate(`/order/${order._id}`)}>
                        Voir
                      </Button>
                      {!order.isDelivered && (
                        <Button size="sm" onClick={() => handleApproveOrder(order._id)}>
                          Approuver
                        </Button>
                      )}
                      <Button size="sm" variant="destructive" onClick={() => handleDeleteOrder(order._id)}>
                        Supprimer
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default AdminDashboard;
