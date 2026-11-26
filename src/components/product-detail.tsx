"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, Minus, Plus, Star } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { useCart } from "@/components/store-provider";
import { formatPrice, products, type Product } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const relatedProducts = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  function addToCart() {
    setMessage(addItem(product, quantity) ? "Added to your bag." : "That quantity is not available.");
  }

  return (
    <div className="container">
      <div className="breadcrumb"><Link href="/shop"><ArrowLeft size={14} /> Back to shop</Link><span>/</span><span>{product.category}</span></div>
      <section className="detail-layout" aria-labelledby="product-title">
        <div className="detail-image"><Image src={product.image} alt={product.name} width={1200} height={1260} sizes="(max-width: 640px) 100vw, 55vw" unoptimized data-testid="product-image" /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1 id="product-title" data-testid="product-title">{product.name}</h1>
          <div className="detail-rating"><Star size={14} fill="currentColor" /> {product.rating.toFixed(1)} <span>Thoughtfully reviewed</span></div>
          <p className="detail-price" data-testid="product-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <p className={product.stock === 0 ? "stock-status out" : "stock-status"} data-testid="stock-status">
            {product.stock === 0 ? "Out of stock" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}
          </p>
          <div className="detail-actions">
            <div className="quantity-control" aria-label="Quantity selector">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1} data-testid="quantity-decrease"><Minus size={14} /></button>
              <input aria-label="Quantity" type="number" min="1" max={product.stock} value={quantity} onChange={(event) => setQuantity(Math.min(product.stock || 1, Math.max(1, Number(event.target.value) || 1)))} data-testid="product-quantity" />
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} disabled={quantity >= product.stock} data-testid="quantity-increase"><Plus size={14} /></button>
            </div>
            <button className="button-primary detail-add" type="button" onClick={addToCart} disabled={product.stock === 0} data-testid="add-to-cart">
              {product.stock === 0 ? "Unavailable" : "Add to bag"}
            </button>
          </div>
          <p className="form-success" aria-live="polite" data-testid="add-to-cart-message">{message}</p>
          <div className="detail-note">Complimentary shipping on orders over $100. Easy returns within 30 days.</div>
        </div>
      </section>
      {relatedProducts.length > 0 && <section className="section related-section" aria-labelledby="related-heading">
        <div className="section-heading"><div><p className="eyebrow">Keep looking</p><h2 id="related-heading">You may also like</h2></div></div>
        <div className="product-grid">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>}
    </div>
  );
}