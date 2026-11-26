"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { formatPrice, products } from "@/lib/products";

type OrderDetails = {
  orderNumber: string;
  status: string;
  createdAt: string;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  paymentMethod: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  items: { id: string; productId: string; productName: string; unitPriceCents: number; quantity: number }[];
};

export function OrderDetailView({ orderNumber }: { orderNumber: string }) {
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/orders/${encodeURIComponent(orderNumber)}`).then(async (response) => {
      const result = await response.json() as { order?: OrderDetails; error?: string };
      if (!response.ok || !result.order) throw new Error(result.error ?? "Order not found.");
      setOrder(result.order);
    }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Order not found."));
  }, [orderNumber]);

  if (error) return <div className="container"><div className="empty-cart"><p>{error}</p><Link className="button-primary" href="/orders">Back to order history</Link></div></div>;
  if (!order) return <div className="container checkout-loading" role="status">Loading order details...</div>;

  return (
    <div className="container">
      <div className="breadcrumb"><Link href="/orders"><ArrowLeft size={14} /> Order history</Link></div>
      <header className="page-intro order-detail-intro"><p className="eyebrow">Order confirmed</p><h1 data-testid="order-number">{order.orderNumber}</h1><p>Placed {new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · <span data-testid="order-status">{order.status}</span></p></header>
      <div className="order-detail-layout">
        <section className="order-detail-items" aria-label="Order items">
          {order.items.map((item) => {
            const product = products.find((entry) => entry.id === item.productId);
            return <article className="cart-line" key={item.id} data-testid="order-item">
              <div className="cart-line-image">{product && <Image src={product.image} alt={item.productName} width={500} height={575} sizes="135px" unoptimized />}</div>
              <div className="cart-line-info"><div className="cart-line-top"><div><span className="cart-line-title">{item.productName}</span><p>Quantity {item.quantity}</p></div><strong>{formatPrice(item.unitPriceCents * item.quantity / 100)}</strong></div></div>
            </article>;
          })}
        </section>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(order.subtotalCents / 100)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>{order.shippingCents === 0 ? "Free" : formatPrice(order.shippingCents / 100)}</strong></div>
          <div className="summary-row summary-total"><span>Total</span><strong>{formatPrice(order.totalCents / 100)}</strong></div>
          <div className="shipping-address"><h3>Shipping to</h3><p>{order.fullName}<br />{order.address}<br />{order.city}, {order.postalCode}<br />{order.email}<br />{order.phone}</p></div>
          <p>Payment: {order.paymentMethod === "demo_card" ? "Demo card" : "Cash on delivery"}</p>
        </aside>
      </div>
    </div>
  );
}