"use client";

import { useEffect, useState } from "react";
import ProductModal from "./ProductModal";

export default function DashboardClient({
  products,
}: {
  products: any[];
}) {
  const [items, setItems] = useState(products);
  const [editing, setEditing] = useState<any | null>(null);

  useEffect(() => {
    setItems(products);
  }, [products]);

  async function handleDelete(id: string) {
    await fetch("/admin/products/delete", {
      method: "POST",
      body: new URLSearchParams({ id }),
    });


    setItems((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleDuplicate(id: string) {
    await fetch("/admin/products/duplicate", {
      method: "POST",
      body: new URLSearchParams({ id }),
    });
    window.location.reload();
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white px-8 py-10">
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-widest">
          PRODUCTOS
        </h1>

        <button
          onClick={() => setEditing({})}
          className="rounded-full bg-red-600 px-6 py-2 text-sm font-bold tracking-widest hover:bg-red-700 transition"
        >
          + NUEVO
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((p) => (
          <div
            key={p.id}
            className="rounded-xl bg-neutral-900 border border-neutral-800 p-4 flex flex-col"
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-contain mb-4 bg-neutral-800 rounded"
              />
            )}
            <h3 className="text-sm font-semibold leading-snug mb-1">
              {p.name}
            </h3>

            <p className="text-sm text-neutral-400 mb-4">
              ${p.price?.toLocaleString("es-AR")}
            </p>
            <div className="mt-auto flex gap-2">
              <button
                onClick={() => setEditing(p)}
                className="flex-1 rounded-full border border-neutral-700 py-1 text-xs hover:bg-neutral-800 transition"
              >
                Editar
              </button>
              <button
                onClick={() => handleDuplicate(p.id)}
                className="rounded-full border border-neutral-700 px-3 py-1 text-xs hover:bg-neutral-800 transition"
              >
                Duplicar
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="rounded-full border border-red-600 px-3 py-1 text-xs text-red-500 hover:bg-red-600 hover:text-white transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <ProductModal
          product={editing.id ? editing : null}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
