"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Star } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import { useCart } from "@/components/store-provider";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [message, setMessage] = useState("");

  function addToCart() {
    setMessage(addItem(product) ? "Added to bag" : "Quantity limit reached");
  }

  return (
    <article className="product-card" data-testid="product-card" data-product-id={product.id}>
      <Link className="product-image-wrap" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <Image src={product.image} alt={product.name} width={900} height={1050} sizes="(max-width: 640px) 50vw, (max-width: 900px) 50vw, 25vw" unoptimized />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </Link>
      <div className="product-info">
        <div className="product-meta">
          <Link href={`/products/${product.slug}`} className="product-title">{product.name}</Link>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-category">{product.category}</p>
        <span className="product-rating"><Star size={12} fill="currentColor" aria-hidden="true" /> {product.rating.toFixed(1)}</span>
        <button className="quick-add" type="button" onClick={addToCart} disabled={product.stock === 0} data-testid="add-to-cart" data-product-id={product.id}>
          {product.stock === 0 ? "Out of stock" : message || "Add to bag"}
        </button>
        <span className="sr-only" aria-live="polite">{message}</span>
      </div>
    </article>
  );
}