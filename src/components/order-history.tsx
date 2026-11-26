"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/products";

type OrderSummary = {
  id: number;
  orderNumber: string;
  totalCents: number;
  status: string;
  createdAt: string;
  items: { id: string; productName: string; quantity: number }[];
};

export function OrderHistory() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);

  useEffect(() => {
    fetch("/api/orders").then(async (response) => {
      if (response.status === 401) {
        setSignedOut(true);
        return;
      }
      if (!response.ok) throw new Error("Orders could not be loaded.");
      const result = await response.json() as { orders: OrderSummary[] };
      setOrders(result.orders);
    }).catch(() => setSignedOut(true)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container checkout-loading" role="status">Loading your orders...</div>;
  if (signedOut) return <div className="container"><header className="page-intro"><p className="eyebrow">Your account</p><h1>Order history</h1></header><section className="empty-cart"><p>Sign in to see your orders.</p><Link className="button-primary" href="/login">Sign in</Link></section></div>;
  if (orders.length === 0) return <div className="container"><header className="page-intro"><p className="eyebrow">Your account</p><h1>Order history</h1></header><section className="empty-cart" data-testid="no-orders"><p>No orders yet. Your next good find is waiting.</p><Link className="button-primary" href="/shop">Explore the shop</Link></section></div>;

  return (
    <div className="container">
      <header className="page-intro"><p className="eyebrow">Your account</p><h1>Order history</h1><p>All of your ShopEase orders, in one place.</p></header>
      <div className="orders-list" data-testid="order-history">
        {orders.map((order) => <article className="order-card" key={order.id} data-testid="order-card">
          <div className="order-card-heading"><div><span className="eyebrow">Order number</span><h2 data-testid="order-number">{order.orderNumber}</h2></div><span className="order-status" data-testid="order-status">{order.status}</span></div>
          <div className="order-card-meta"><span>{new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span><span>{order.items.reduce((total, item) => total + item.quantity, 0)} items</span><strong>{formatPrice(order.totalCents / 100)}</strong></div>
          <div className="order-card-products">{order.items.map((item) => <span key={item.id}>{item.productName} <small>× {item.quantity}</small></span>)}</div>
          <Link className="text-link" href={`/orders/${order.orderNumber}`} data-testid="order-details-link">View details <ArrowRight size={14} /></Link>
        </article>)}
      </div>
    </div>
  );
}