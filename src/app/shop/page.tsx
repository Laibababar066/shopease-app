import { ShopCatalog } from "@/components/shop-catalog";

type ShopPageProps = { searchParams: Promise<{ q?: string; category?: string; sort?: string }> };

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  return <ShopCatalog initialQuery={params.q ?? ""} initialCategory={params.category ?? ""} initialSort={params.sort ?? "featured"} />;
}