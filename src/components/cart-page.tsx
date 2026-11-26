"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/store-provider";
import { formatPrice, products } from "@/lib/products";

export function CartPage() {
  const { items, setQuantity, removeItem } = useCart();
  const lines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 9.5;

  if (lines.length === 0) {
    return <div className="container">
      <header className="page-intro"><p className="eyebrow">Your selection</p><h1>Your bag</h1></header>
      <section className="empty-cart" data-testid="empty-cart">
        <p>Your bag is taking a quiet moment.</p>
        <Link className="button-primary" href="/shop" data-testid="continue-shopping">Continue shopping</Link>
      </section>
    </div>;
  }

  return (
    <div className="container">
      <header className="page-intro"><p className="eyebrow">Your selection</p><h1>Your bag <span className="cart-heading-count">({lines.reduce((sum, line) => sum + line.quantity, 0)})</span></h1></header>
      <div className="cart-layout">
        <section className="cart-lines" aria-label="Cart items">
          {lines.map(({ product, quantity }) => (
            <article className="cart-line" key={product.id} data-testid="cart-item" data-product-id={product.id}>
              <Link className="cart-line-image" href={`/products/${product.slug}`}><Image src={product.image} alt={product.name} width={500} height={575} sizes="135px" unoptimized /></Link>
              <div className="cart-line-info">
                <div className="cart-line-top"><div><Link className="cart-line-title" href={`/products/${product.slug}`}>{product.name}</Link><p>{product.category}</p></div><strong>{formatPrice(product.price * quantity)}</strong></div>
                <p className="cart-stock">{product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}</p>
                <div className="cart-line-controls">
                  <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                    <button type="button" aria-label={`Decrease ${product.name} quantity`} disabled={quantity <= 1} onClick={() => setQuantity(product.id, quantity - 1)} data-testid="quantity-decrease"><Minus size={13} /></button>
                    <span data-testid="cart-quantity">{quantity}</span>
                    <button type="button" aria-label={`Increase ${product.name} quantity`} disabled={quantity >= product.stock} onClick={() => setQuantity(product.id, quantity + 1)} data-testid="quantity-increase"><Plus size={13} /></button>
                  </div>
                  <button className="remove-item" type="button" onClick={() => removeItem(product.id)} data-testid="remove-from-cart"><Trash2 size={14} /> Remove</button>
                </div>
              </div>
            </article>
          ))}
          <Link className="text-link continue-link" href="/shop">Continue shopping</Link>
        </section>
        <aside className="order-summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Subtotal</span><strong data-testid="cart-subtotal">{formatPrice(subtotal)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong data-testid="cart-shipping">{shipping === 0 ? "Free" : formatPrice(shipping)}</strong></div>
          <div className="summary-row summary-total"><span>Total</span><strong data-testid="cart-total">{formatPrice(subtotal + shipping)}</strong></div>
          <Link className="button-primary checkout-button" href="/checkout" data-testid="proceed-to-checkout">Proceed to checkout</Link>
          <p>Shipping is free on orders over $100.</p>
        </aside>
      </div>
    </div>
  );
}