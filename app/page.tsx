import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/controllers/products";
import Image from "next/image";

export default async function Home() {
  const products = await getProducts();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-8">
      {products.map((product) => {
        return (
          <ProductCard
            slug={product.slug}
            id={product.id}
            name={product.name}
            productDetails={product.productDetails}
            productPrice={product.productPrice}
            productThumbnail={product.productThumbnail}
            stockQty={product.stockQty}
            key={product.id}
          />
        );
      })}
    </div>
  );
}
