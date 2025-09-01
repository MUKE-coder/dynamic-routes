import { ProductCardProps } from "@/components/ProductCard";

export async function getProducts(): Promise<ProductCardProps[]> {
  try {
    const res = await fetch(
      "https://inventory-app-ten-gilt.vercel.app/api/v1/products"
    );
    const result = await res.json();
    const products = result.data.map((item: any) => {
      return {
        id: item.id,
        name: item.name,
        slug: item.slug,
        productDetails: item.productDetails,
        productPrice: item.productPrice,
        productThumbnail: item.productThumbnail,
        stockQty: item.stockQty,
      };
    });
    // console.log(products);
    return products;
  } catch (error) {
    console.log(error);
    return [];
  }
}
