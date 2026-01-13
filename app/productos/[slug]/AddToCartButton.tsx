"use client";

import { useState } from "react";
import { useCart } from "@/app/context/CartContext";

export default function AddToCartButton({
  product,
}: {
  product: {
    id: string;
    name: string;
    price: number;
    image: string | null;
  };
}) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="h-10 w-10 border text-lg"
        >
          −
        </button>

        <span className="w-8 text-center font-semibold">
          {qty}
        </span>

        <button
          onClick={() => setQty((q) => q + 1)}
          className="h-10 w-10 border text-lg"
        >
          +
        </button>
      </div>

      <button
        onClick={() => {
          addItem({
            ...product,
            quantity: qty, 
          });

          alert("Producto agregado al carrito");
        }}
        className="w-full bg-black text-white py-4 font-semibold tracking-widest hover:bg-gray-900 transition"
      >
        AGREGAR AL CARRITO
      </button>
    </div>
  );
}
