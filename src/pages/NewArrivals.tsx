import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const newProducts = products.filter((p) => p.newArrival);

const NewArrivals = () => (
  <main className="pt-24 pb-16">
    <div className="container mx-auto px-4">
      <h1 className="font-display text-4xl md:text-5xl font-bold mb-2">Nouveautés</h1>
      <p className="text-muted-foreground mb-10">Les dernières pièces de notre collection</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {newProducts.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  </main>
);

export default NewArrivals;
