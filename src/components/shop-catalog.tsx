"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/products";

type ShopCatalogProps = { initialQuery: string; initialCategory: string; initialSort: string };

export function ShopCatalog({ initialQuery, initialCategory, initialSort }: ShopCatalogProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : "All categories");
  const [maxPrice, setMaxPrice] = useState(700);
  const [sort, setSort] = useState(initialSort || "featured");
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (category === "All categories" || product.category === category) &&
      product.price <= maxPrice,
    );
    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "newest") filtered.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return filtered;
  }, [category, maxPrice, query, sort]);

  function clearFilters() {
    setQuery("");
    setCategory("All categories");
    setMaxPrice(700);
    setSort("featured");
  }

  return (
    <div className="container">
      <header className="page-intro shop-intro">
        <p className="eyebrow">A considered collection</p>
        <h1>Shop all</h1>
        <p>Everyday pieces, chosen for good materials, lasting forms, and the way they make a space feel.</p>
      </header>
      <div className="catalog-toolbar">
        <div className="catalog-count" data-testid="search-result-count" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}</div>
        <label className="sort-control">Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products" data-testid="product-sort">
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="name">Alphabetical</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>
      <div className="catalog-layout">
        <aside className="filter-panel" aria-label="Product filters">
          <h2><SlidersHorizontal size={15} /> Refine</h2>
          <label className="filter-label" htmlFor="catalog-search">Search</label>
          <input id="catalog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" data-testid="product-search" />
          <label className="filter-label" htmlFor="category-filter">Category</label>
          <select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)} data-testid="category-filter">
            <option>All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <label className="filter-label" htmlFor="price-filter">Maximum price <span>${maxPrice}</span></label>
          <input id="price-filter" type="range" min="25" max="700" step="5" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} data-testid="price-filter" />
          <button type="button" className="clear-filters" onClick={clearFilters} data-testid="clear-filters">Clear filters</button>
        </aside>
        {visibleProducts.length ? (
          <div className="product-grid catalog-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : (
          <div className="empty-results" data-testid="no-results">
            <h2>No pieces found</h2>
            <p>Try a different search or clear your filters to see the full collection.</p>
            <button type="button" className="button-secondary" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}