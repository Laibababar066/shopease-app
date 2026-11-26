import Link from "next/link";

export default function NotFound() {
  return <div className="container not-found">
    <p className="eyebrow">404</p>
    <h1>This page wandered off.</h1>
    <p>The address may be out of date, or the page may have moved.</p>
    <Link className="button-primary" href="/">Back to ShopEase</Link>
  </div>;
}