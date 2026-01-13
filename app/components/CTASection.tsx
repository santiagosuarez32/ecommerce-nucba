"use client";

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="w-full">
      <Link
        href="/productos"
        className="relative block h-[70vh] w-full overflow-hidden group"
      >
        <img
          src="/cta.jpg"
          alt="Ir a productos"
          className="
            absolute inset-0 h-full w-full object-cover
            transition-transform duration-700
            group-hover:scale-110
            hidden md:block
          "
        />

        <img
          src="/mobile.jpg"
          alt="Ir a productos"
          className="
            absolute inset-0 h-full w-full object-cover
            transition-transform duration-700
            group-hover:scale-110
            block md:hidden
          "
        />

        <div
          className="
            absolute inset-0 bg-black/40
            transition
            group-hover:bg-black/55
          "
        />
      </Link>
    </section>
  );
}
