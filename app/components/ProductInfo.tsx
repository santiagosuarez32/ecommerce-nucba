"use client";

import { useState } from "react";

export default function ProductInfo() {
  const [qty, setQty] = useState(1);
  const [flavor, setFlavor] = useState("Cookies & Cream");

  return (
    <div className="space-y-6">
      <span className="inline-block rounded bg-yellow-400 px-3 py-1 text-xs font-semibold">
        15% OFF comprando 2 o más
      </span>

      <h1 className="text-3xl font-bold">
        ENA Whey Protein True Made 1000 gr.
      </h1>

      <div>
        <p className="text-3xl font-extrabold">$56.000</p>
        <p className="text-sm text-gray-500">
          Precio sin impuestos: $46.280
        </p>
      </div>

      <p className="text-sm">
        6 cuotas sin interés de{" "}
        <strong>$9.333</strong>
      </p>

      <div>
        <p className="mb-2 font-semibold">Sabor:</p>
        <div className="flex flex-wrap gap-2">
          {["Cookies & Cream", "Chocolate", "Vainilla"].map((s) => (
            <button
              key={s}
              onClick={() => setFlavor(s)}
              className={`rounded border px-3 py-1 text-sm ${
                flavor === s
                  ? "border-black bg-black text-white"
                  : "bg-white hover:border-black"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center rounded border">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="px-3 py-2"
          >
            −
          </button>
          <span className="w-10 text-center">{qty}</span>
          <button
            onClick={() => setQty(qty + 1)}
            className="px-3 py-2"
          >
            +
          </button>
        </div>

        <button className="flex-1 rounded-lg bg-black py-4 text-white font-semibold hover:bg-gray-800 transition">
          Agregar al carrito
        </button>
      </div>

      <ul className="space-y-2 text-sm">
        <li>✔ Compra protegida</li>
        <li>✔ Cambios y devoluciones</li>
        <li>✔ Envíos a todo el país</li>
      </ul>

      <div className="mt-4">
        <p className="mb-2 font-semibold">Medios de envío</p>
        <div className="flex gap-2">
          <input
            placeholder="Tu código postal"
            className="w-full rounded border px-3 py-2"
          />
          <button className="rounded border px-4">
            Calcular
          </button>
        </div>
      </div>
    </div>
  );
}
