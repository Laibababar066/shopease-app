import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="brand" href="/">shop<span>ease</span></Link>
          <p>Thoughtful pieces for slower mornings, softer evenings, and everything in between.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <div className="footer-links"><Link href="/shop">Shop all</Link><Link href="/categories">Categories</Link><Link href="/about">Our story</Link></div>
        </div>
        <div className="footer-column">
          <h2>Customer care</h2>
          <div className="footer-links"><Link href="/contact">Contact us</Link><Link href="/orders">Order history</Link><Link href="/profile">Your account</Link></div>
        </div>
        <div className="footer-column">
          <h2>ShopEase</h2>
          <div className="footer-links"><span>Considered design</span><span>Made for everyday</span><span>Since 2024</span></div>
        </div>
      </div>
      <div className="footer-bottom"><span>Copyright 2026 ShopEase. All rights reserved.</span><span>Secure checkout | Demo store</span></div>
    </footer>
  );
}