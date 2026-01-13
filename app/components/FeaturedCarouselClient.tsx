"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string | null;
  discount?: number | null;
};

const ITEMS_PER_PAGE = 4;
const CARD_WIDTH = 280;

export default function FeaturedCarouselClient({
  products,
}: {
  products: Product[];
}) {
  const [page, setPage] = useState(0);

  const maxPage = Math.max(
    0,
    Math.ceil(products.length / ITEMS_PER_PAGE) - 1
  );

  return (
    <section className="bg-white py-10 text-black">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-widest">
            DESTACADOS
          </h2>

          <div className="flex gap-3">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="h-9 w-9 rounded-full border border-gray-300
                         flex items-center justify-center
                         hover:bg-black hover:text-white transition
                         disabled:opacity-30"
            >
              ←
            </button>

            <button
              onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
              disabled={page === maxPage}
              className="h-9 w-9 rounded-full border border-gray-300
                         flex items-center justify-center
                         hover:bg-black hover:text-white transition
                         disabled:opacity-30"
            >
              →
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: -(page * ITEMS_PER_PAGE * CARD_WIDTH) }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          >
            {products.map((p) => {
              const hasDiscount = p.discount && p.discount > 0;

              const finalPrice = hasDiscount
                ? Math.round(p.price - (p.price * p.discount!) / 100)
                : p.price;

              return (
                <Link
                  key={p.id}
                  href={`/productos/${p.slug}`}
                  className="block min-w-[280px] max-w-[280px] shrink-0"
                >
                  <article className="cursor-pointer">
                    <div className="relative bg-gray-100">
                      {hasDiscount && (
                        <span className="absolute top-2 left-2 bg-yellow-400
                                         text-black text-[10px] font-semibold
                                         px-2 py-1">
                          {p.discount}% OFF
                        </span>
                      )}

                      <img
                        src={p.image ?? "/placeholder-product.png"}
                        alt={p.name}
                        className="w-full h-56 object-contain"
                      />
                    </div>

                    <h3 className="mt-3 text-sm leading-snug">
                      {p.name}
                    </h3>

                    <p className="mt-1 text-lg font-bold">
                      ${finalPrice.toLocaleString("es-AR")}
                    </p>

                    {hasDiscount && (
                      <p className="text-xs text-gray-400 line-through">
                        ${p.price.toLocaleString("es-AR")}
                      </p>
                    )}

                    <p className="text-xs text-gray-500">
                      6x sin interés
                    </p>
                  </article>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
