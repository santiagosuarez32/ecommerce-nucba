"use client";

import { saveProduct } from "./actions";
import { useState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import ImageUpload from "./ImageUpload";


function SubmitButton({ onSuccess }: { onSuccess: () => void }) {
  const { pending } = useFormStatus();
  const wasPending = useRef(false);

  useEffect(() => {
    if (wasPending.current && !pending) {
      onSuccess();
    }
    wasPending.current = pending;
  }, [pending, onSuccess]);

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-red-700 px-6 py-2.5 font-extrabold uppercase tracking-wide text-white
                 hover:bg-red-800 transition disabled:opacity-60 shadow-lg shadow-red-700/30"
    >
      {pending ? "Guardando…" : "Guardar"}
    </button>
  );
}


export default function ProductModal({
  product,
  onClose,
}: {
  product: any | null;
  onClose: () => void;
}) {
  const [image, setImage] = useState<string | null>(product?.image ?? null);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm grid place-items-center p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-neutral-900 border border-neutral-800 shadow-2xl">


        <div className="flex justify-between items-center p-6 border-b border-neutral-800">
          <h3 className="font-extrabold text-lg uppercase tracking-wide text-white">
            {product ? "Editar producto" : "Nuevo producto"}
          </h3>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white transition"
          >
            ✕
          </button>
        </div>

 
        <form
          action={saveProduct}
          className="p-6 grid grid-cols-2 gap-4 text-white"
        >
          {product && <input type="hidden" name="id" value={product.id} />}
          <input type="hidden" name="image" value={image ?? ""} />

          <input
            name="name"
            defaultValue={product?.name ?? ""}
            placeholder="Nombre del producto"
            className="col-span-2 rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5
                       focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />


          <input
            name="price"
            defaultValue={product?.price ?? ""}
            placeholder="Precio"
            type="number"
            className="rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5
                       focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            name="category"
            defaultValue={product?.category ?? ""}
            placeholder="Categoría"
            className="rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5
                       focus:outline-none focus:ring-2 focus:ring-red-600"
          />

    
          <input
            name="flavor"
            defaultValue={product?.flavor ?? ""}
            placeholder="Sabor (ej: Chocolate)"
            className="rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5
                       focus:outline-none focus:ring-2 focus:ring-red-600"
          />


          <div className="col-span-2 flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-neutral-300">
              <input
                type="checkbox"
                name="onSale"
                defaultChecked={product?.onSale ?? false}
                className="accent-red-600"
              />
              En descuento
            </label>

            <input
              name="discount"
              type="number"
              min={1}
              max={90}
              defaultValue={product?.discount ?? ""}
              placeholder="% OFF"
              className="w-32 rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5
                         focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>


          <ImageUpload value={image} onChange={setImage} />


          <textarea
            name="description"
            defaultValue={product?.description ?? ""}
            placeholder="Descripción"
            className="col-span-2 rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5
                       focus:outline-none focus:ring-2 focus:ring-red-600"
            rows={3}
          />

 
          <div className="col-span-2 flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-neutral-700 px-6 py-2 text-sm font-semibold
                         text-neutral-300 hover:bg-neutral-800 hover:text-white transition"
            >
              Cancelar
            </button>

            <SubmitButton onSuccess={onClose} />
          </div>
        </form>
      </div>
    </div>
  );
}
