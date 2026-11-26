import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container about-page">
      <header className="page-intro"><p className="eyebrow">A little about us</p><h1>Made for living,<br />not just looking.</h1><p>ShopEase is a home and lifestyle shop for the pieces that make ordinary days feel considered.</p></header>
      <div className="about-image" role="img" aria-label="A calm, naturally lit home interior" />
      <section className="about-copy">
        <div><p className="eyebrow">Our point of view</p><h2>Buy fewer things.<br />Love them for longer.</h2></div>
        <div><p>We believe good design is not about filling a room. It is about finding objects that work hard, feel honest, and make you glad they are there.</p><p>Our collection brings together useful forms, tactile materials, and timeless details at approachable prices. Every piece is selected to be used, kept, and lived with.</p><Link className="text-link" href="/shop">Explore the collection <ArrowRight size={14} /></Link></div>
      </section>
    </div>
  );
}