"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ProductsFiltersClient({
  categories,
  flavors,
}: {
  categories: string[];
  flavors: string[];
}) {
  const router = useRouter();
  const params = useSearchParams();

  const categoria = params.get("categoria");
  const sabor = params.get("sabor");
  const priceMax = Number(params.get("precioMax") ?? 200000);

  function updateParam(key: string, value: string | null) {
    const newParams = new URLSearchParams(params.toString());

    if (!value) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }

    router.push(`/productos?${newParams.toString()}`);
  }

  function clearFilters() {
    router.push("/productos");
  }

  return (
    <aside className="bg-white rounded-2xl p-6 h-fit border border-gray-200">
      <h2 className="mb-6 text-sm font-bold tracking-widest uppercase">
        Filtrar por
      </h2>

      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase text-gray-500">
          Categorías
        </p>

        <ul className="space-y-2 text-sm">
          {categories.map((cat) => (
            <li
              key={cat}
              onClick={() =>
                updateParam(
                  "categoria",
                  categoria === cat ? null : cat
                )
              }
              className={`cursor-pointer rounded-lg px-2 py-1 transition
                ${
                  categoria === cat
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase text-gray-500">
          Sabor
        </p>

        <ul className="space-y-2 text-sm">
          {flavors.map((f) => (
            <li
              key={f}
              onClick={() =>
                updateParam(
                  "sabor",
                  sabor === f ? null : f
                )
              }
              className={`cursor-pointer rounded-lg px-2 py-1 transition
                ${
                  sabor === f
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
            >
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
          Precio máximo
        </p>

        <p className="mb-2 text-sm font-semibold">
          Hasta ${priceMax.toLocaleString("es-AR")}
        </p>

        <input
          type="range"
          min={0}
          max={200000}
          value={priceMax}
          onChange={(e) =>
            updateParam("precioMax", e.target.value)
          }
          className="w-full accent-black"
        />

        <div className="mt-1 text-xs text-gray-500 flex justify-between">
          <span>$0</span>
          <span>$200.000</span>
        </div>
      </div>

      {(categoria || sabor || params.get("precioMax")) && (
        <button
          onClick={clearFilters}
          className="w-full rounded-full border border-gray-300 py-2
                     text-xs font-semibold tracking-widest
                     hover:bg-black hover:text-white transition"
        >
          LIMPIAR FILTROS
        </button>
      )}
    </aside>
  );
}
