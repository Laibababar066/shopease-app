"use client";

import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "@/components/store-provider";

export function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="announcement">Complimentary shipping on orders over $100</div>
      <div className="header-main">
        <Link className="brand" href="/" aria-label="ShopEase home">shop<span>ease</span></Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="header-actions">
          <form action="/shop" className="header-search" role="search">
            <Search size={16} aria-hidden="true" />
            <input name="q" type="search" placeholder="Search" aria-label="Search products" data-testid="site-search" />
          </form>
          <Link className="icon-link" href="/profile" aria-label="Your account" data-testid="account-link"><UserRound size={18} /></Link>
          <Link className="icon-link cart-link" href="/cart" aria-label={`Shopping cart, ${itemCount} items`} data-testid="cart-link">
            <ShoppingBag size={19} />
            <span className="cart-count" data-testid="cart-count" aria-live="polite">{itemCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}