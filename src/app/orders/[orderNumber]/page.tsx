import { OrderDetailView } from "@/components/order-detail-view";

export default async function OrderDetailsPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await params;
  return <OrderDetailView orderNumber={orderNumber} />;
}