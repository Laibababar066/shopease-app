import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter((product) => product.isNew).slice(0, 4);

  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">A softer kind of everyday</p>
          <h1 id="hero-title">Make room for the good things.</h1>
          <p>Thoughtful homewares and everyday pieces, chosen to bring a little more ease to the way you live.</p>
          <Link className="button-primary" href="/shop" data-testid="shop-now">Shop the collection <ArrowRight size={15} /></Link>
        </div>
        <div className="hero-image" role="img" aria-label="A calm, sunlit living room with considered furniture and soft neutral textures" />
      </section>

      <section className="section container" aria-labelledby="categories-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Find your feeling</p><h2 id="categories-heading">Shop by category</h2></div>
          <Link className="text-link" href="/categories">All categories <ArrowRight size={14} /></Link>
        </div>
        <div className="category-grid">
          {[
            ["Home Decor", "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80"],
            ["Lighting", "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"],
            ["Furniture", "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=700&q=80"],
            ["Textiles", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80"],
          ].map(([category, image]) => (
            <Link className="category-card" href={`/shop?category=${encodeURIComponent(category)}`} key={category} data-testid="category-card">
              <Image src={image} alt="" width={700} height={700} sizes="(max-width: 640px) 50vw, 25vw" unoptimized />
              <span>{category}<ArrowDownRight size={17} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container" aria-labelledby="bestsellers-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Loved for a reason</p><h2 id="bestsellers-heading">The best of ShopEase</h2></div>
          <Link className="text-link" href="/shop">Shop all <ArrowRight size={14} /></Link>
        </div>
        <div className="product-grid">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="story-band" aria-labelledby="story-heading">
        <div className="story-image" role="img" aria-label="A warmly furnished living space" />
        <div className="story-copy">
          <p className="eyebrow">Less, but more meaningful</p>
          <h2 id="story-heading">Good design should feel like coming home.</h2>
          <p>We look for pieces that earn their place: considered materials, honest craft, and forms that feel good to live with.</p>
          <Link className="text-link" href="/about">Get to know us <ArrowRight size={14} /></Link>
        </div>
      </section>

      <section className="section container" aria-labelledby="new-arrivals-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Just found their way here</p><h2 id="new-arrivals-heading">New arrivals</h2></div>
          <Link className="text-link" href="/shop?sort=newest">Discover more <ArrowRight size={14} /></Link>
        </div>
        <div className="product-grid">{newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <Newsletter />
    </>
  );
}

function Newsletter() {
  return (
    <section className="newsletter container" aria-labelledby="newsletter-title">
      <div><p className="eyebrow">A little note from us</p><h2 id="newsletter-title">Good things, now and then.</h2><p>New finds, thoughtful stories, and 10% off your first order.</p></div>
      <NewsletterForm />
    </section>
  );
}
