import { prisma } from "@/lib/prisma";
import ProductsFilters from "../components/ProductsFilters";
import ProductCard from "../components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<{
    categoria?: string;
    sabor?: string;
    precioMax?: string;
  }>;
}) {
  const params = await searchParams;

  const where: any = {
    slug: { not: null },
  };

  if (params.categoria) {
    where.category = {
      equals: params.categoria,
      mode: "insensitive",
    };
  }

  if (params.sabor) {
    where.flavor = {
      equals: params.sabor,
      mode: "insensitive",
    };
  }

  if (params.precioMax) {
    where.price = {
      lte: Number(params.precioMax),
    };
  }

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      image: true,
      discount: true,
      category: true,
      flavor: true,
    },
  });

  return (
    <main className="bg-white pt-32 pb-20 text-black">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}
        <div className="mb-10">
          <p className="text-xs text-gray-400 mb-2">
            Inicio &gt; SUPLEMENTOS
          </p>
          <h1 className="text-2xl font-bold tracking-widest">
            SUPLEMENTOS
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
          <ProductsFilters />

          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.length === 0 ? (
              <p className="text-sm text-gray-500">
                No hay productos para este filtro
              </p>
            ) : (
              products.map((product) => {
                // 🛡️ GUARD CLAUSE + TS FIX
                if (!product.slug) return null;

                return (
                  <ProductCard
                    key={product.id}
                    product={{
                      ...product,
                      slug: product.slug, 
                    }}
                  />
                );
              })
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
