"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { useCart } from "@/components/store-provider";
import { formatPrice, products } from "@/lib/products";

type ShippingDetails = { name: string; email: string; phone: string; address: string; city: string; postalCode: string };
type OrderResult = {
  orderNumber: string;
  totalCents: number;
};

const emptyDetails: ShippingDetails = { name: "", email: "", phone: "", address: "", city: "", postalCode: "" };

export function CheckoutForm() {
  const { items, clearCart } = useCart();
  const [details, setDetails] = useState(emptyDetails);
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [authStatus, setAuthStatus] = useState<"loading" | "signed-in" | "signed-out">("loading");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<OrderResult | null>(null);

  useEffect(() => {
    fetch("/api/auth/me").then(async (response) => {
      if (!response.ok) {
        setAuthStatus("signed-out");
        return;
      }
      const result = await response.json() as { user: { name: string; email: string; phone: string; address: string; city: string; postalCode: string } };
      setDetails({ name: result.user.name, email: result.user.email, phone: result.user.phone, address: result.user.address, city: result.user.city, postalCode: result.user.postalCode });
      setAuthStatus("signed-in");
    }).catch(() => setAuthStatus("signed-out"));
  }, []);

  const lines = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 9.5;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: details.name,
          email: details.email,
          phone: details.phone,
          address: details.address,
          city: details.city,
          postalCode: details.postalCode,
          paymentMethod,
          items,
        }),
      });
      const result = await response.json() as { error?: string; order?: OrderResult };
      if (!response.ok || !result.order) {
        setError(result.error ?? "We could not place your order. Please try again.");
        return;
      }
      setOrder(result.order);
      clearCart();
    } catch {
      setError("We could not reach the server. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (order) return <div className="container">
    <section className="order-success" data-testid="order-success" role="status">
      <p className="eyebrow">Thank you</p>
      <h1>Your order is on its way.</h1>
      <p>Order <strong data-testid="order-number">{order.orderNumber}</strong> has been placed successfully.</p>
      <p className="success-total">Order total: {formatPrice(order.totalCents / 100)}</p>
      <Link className="button-primary" href={`/orders/${order.orderNumber}`} data-testid="view-order">View order details</Link>
    </section>
  </div>;

  if (lines.length === 0) return <div className="container">
    <header className="page-intro"><p className="eyebrow">Almost yours</p><h1>Checkout</h1></header>
    <section className="empty-cart" data-testid="checkout-empty-cart"><p>Your bag is empty. Add something lovely before checkout.</p><Link className="button-primary" href="/shop">Continue shopping</Link></section>
  </div>;

  if (authStatus === "loading") return <div className="container checkout-loading" role="status">Loading your checkout...</div>;
  if (authStatus === "signed-out") return <div className="container">
    <header className="page-intro"><p className="eyebrow">Almost yours</p><h1>Checkout</h1></header>
    <section className="auth-required" data-testid="checkout-auth-required"><p>Please sign in to place your order.</p><Link className="button-primary" href="/login">Sign in to continue</Link></section>
  </div>;

  const update = (key: keyof ShippingDetails, value: string) => setDetails((current) => ({ ...current, [key]: value }));

  return (
    <div className="container">
      <header className="page-intro"><p className="eyebrow">Almost yours</p><h1>Checkout</h1></header>
      <form className="checkout-layout" onSubmit={submit} noValidate data-testid="checkout-form">
        <div className="checkout-sections">
          <section className="checkout-section" aria-labelledby="shipping-heading">
            <h2 id="shipping-heading">Shipping details</h2>
            <div className="form-grid">
              <FormInput label="Full name" value={details.name} onChange={(value) => update("name", value)} testId="checkout-name" autoComplete="name" required minLength={2} />
              <FormInput label="Email address" value={details.email} onChange={(value) => update("email", value)} testId="checkout-email" type="email" autoComplete="email" required />
              <FormInput label="Phone number" value={details.phone} onChange={(value) => update("phone", value)} testId="checkout-phone" type="tel" autoComplete="tel" required />
              <FormInput label="Street address" value={details.address} onChange={(value) => update("address", value)} testId="checkout-address" autoComplete="street-address" required minLength={5} wide />
              <FormInput label="City" value={details.city} onChange={(value) => update("city", value)} testId="checkout-city" autoComplete="address-level2" required minLength={2} />
              <FormInput label="Postal code" value={details.postalCode} onChange={(value) => update("postalCode", value)} testId="checkout-postal-code" autoComplete="postal-code" required />
            </div>
          </section>
          <section className="checkout-section" aria-labelledby="payment-heading">
            <h2 id="payment-heading">Payment</h2>
            <div className="payment-options">
              <label className="payment-option"><input type="radio" name="paymentMethod" value="cash_on_delivery" checked={paymentMethod === "cash_on_delivery"} onChange={(event) => setPaymentMethod(event.target.value)} data-testid="payment-cod" /><span><strong>Cash on delivery</strong><small>Pay when your order arrives</small></span></label>
              <label className="payment-option"><input type="radio" name="paymentMethod" value="demo_card" checked={paymentMethod === "demo_card"} onChange={(event) => setPaymentMethod(event.target.value)} data-testid="payment-demo-card" /><span><strong>Demo card</strong><small>Simulated payment only. No card details or charge.</small></span></label>
            </div>
          </section>
          {error && <p className="form-error" role="alert" data-testid="checkout-error">{error}</p>}
          <button className="button-primary checkout-submit" type="submit" disabled={pending} data-testid="checkout-submit">{pending ? "Placing order..." : "Place order"}</button>
        </div>
        <aside className="order-summary checkout-summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <div className="checkout-products">{lines.map(({ product, quantity }) => <div className="checkout-product" key={product.id} data-testid="checkout-product"><Image src={product.image} alt="" width={46} height={53} sizes="46px" unoptimized /><div><strong>{product.name}</strong><span>Qty {quantity}</span></div><b>{formatPrice(product.price * quantity)}</b></div>)}</div>
          <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>{shipping === 0 ? "Free" : formatPrice(shipping)}</strong></div>
          <div className="summary-row summary-total"><span>Total</span><strong data-testid="checkout-total">{formatPrice(subtotal + shipping)}</strong></div>
        </aside>
      </form>
    </div>
  );
}

function FormInput({
  label, value, onChange, testId, type = "text", autoComplete, required = false, minLength, wide = false,
}: {
  label: string; value: string; onChange: (value: string) => void; testId: string; type?: string;
  autoComplete: string; required?: boolean; minLength?: number; wide?: boolean;
}) {
  return <label className={`form-field${wide ? " field-wide" : ""}`} htmlFor={testId}>
    <span>{label}</span>
    <input id={testId} type={type} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} required={required} minLength={minLength} data-testid={testId} />
  </label>;
}