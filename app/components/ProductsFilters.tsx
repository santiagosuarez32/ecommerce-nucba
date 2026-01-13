import { prisma } from "@/lib/prisma";
import ProductsFiltersClient from "./ProductsFiltersClient";

export default async function ProductsFilters() {
  const categories = await prisma.product.findMany({
    distinct: ["category"],
    select: { category: true },
    where: { category: { not: null } },
  });

  const flavors = await prisma.product.findMany({
    distinct: ["flavor"],
    select: { flavor: true },
    where: { flavor: { not: null } },
  });

  return (
    <ProductsFiltersClient
      categories={categories.map((c) => c.category!)}
      flavors={flavors.map((f) => f.flavor!)}
    />
  );
}
