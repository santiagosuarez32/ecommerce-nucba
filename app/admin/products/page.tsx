import { prisma } from "@/lib/prisma";
import DashboardClient from "./DashboardClient";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { id: "desc" },
  });

  return <DashboardClient products={products} />;
}
