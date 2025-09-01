"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";

export interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  productDetails: string;
  productPrice: number;
  productThumbnail: string;
  stockQty: number;
}

export function ProductCard({
  id,
  name,
  productDetails,
  productPrice,
  productThumbnail,
  stockQty,
}: ProductCardProps) {
  return (
    <Card className="w-full max-w-sm overflow-hidden">
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="aspect-square bg-gray-50 relative overflow-hidden">
          <Image
            src={productThumbnail || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="p-4 space-y-3">
          {/* Title and Description */}
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground text-lg leading-tight line-clamp-1">
              {name}
            </h3>
            <p className="text-muted-foreground text-sm line-clamp-1">
              {productDetails}
            </p>
          </div>

          {/* Price and Stock */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-blue-600">
              ${productPrice}
            </span>
            <span className="text-sm text-muted-foreground">
              {stockQty} items
            </span>
          </div>

          {/* Add to Cart Button */}
          <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white">
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Product
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
