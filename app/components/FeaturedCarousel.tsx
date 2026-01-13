import { prisma } from "@/lib/prisma";
import FeaturedCarouselClient from "./FeaturedCarouselClient";

export default async function FeaturedCarousel() {
  const products = await prisma.product.findMany({
    where: {
      image: { not: null },
      slug: { not: null },
    },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      image: true,
      discount: true,
    },
  });

  const normalized = products.map((p) => ({
    ...p,
    slug: p.slug!,
  }));

  const shuffled = normalized
    .sort(() => 0.5 - Math.random())
    .slice(0, 10);

  return <FeaturedCarouselClient products={shuffled} />;
}
