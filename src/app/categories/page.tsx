import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories, products } from "@/lib/products";

export default function CategoriesPage() {
  return (
    <div className="container">
      <header className="page-intro"><p className="eyebrow">Browse by room and ritual</p><h1>Categories</h1><p>Find the pieces that make your everyday feel a little more like your own.</p></header>
      <div className="category-grid category-page-grid">
        {categories.map((category) => {
          const product = products.find((item) => item.category === category);
          return <Link className="category-card" href={`/shop?category=${encodeURIComponent(category)}`} key={category} data-testid="category-card">
            {product && <Image src={product.image} alt="" width={700} height={800} sizes="(max-width: 640px) 50vw, 25vw" unoptimized />}
            <span>{category}<ArrowRight size={17} /></span>
          </Link>;
        })}
      </div>
    </div>
  );
}