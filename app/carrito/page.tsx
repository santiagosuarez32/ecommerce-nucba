"use client";

import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const {
    items,
    removeItem,
    increaseQty,
    decreaseQty,
    clearCart,
  } = useCart();

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  function handleCheckout() {
    alert("✅ Pedido realizado con éxito");
    clearCart();
  }

  return (
    <main className="bg-white pt-32 pb-20 text-black">
      <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-3 gap-10">

     
        <div className="md:col-span-2 space-y-6">
          <h1 className="text-xl font-bold">Tu pedido</h1>

          {items.length === 0 && (
            <p className="text-gray-500">
              El carrito está vacío
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 border-b pb-4"
            >
           
              <div className="w-20 h-20 bg-gray-100 flex items-center justify-center">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="object-contain"
                  />
                )}
              </div>

        
              <div className="flex-1">
                <h3 className="text-sm font-semibold">
                  {item.name}
                </h3>

                <div className="mt-2 flex items-center gap-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="border px-2"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="border px-2"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 text-xs text-red-600"
                  >
                    Eliminar
                  </button>
                </div>
              </div>

       
              <div className="font-semibold">
                ${(item.price * item.quantity).toLocaleString("es-AR")}
              </div>
            </div>
          ))}
        </div>

   
        <aside className="border p-6 h-fit">
          <h2 className="font-bold mb-4">
            Resumen de compra
          </h2>

          <div className="flex justify-between text-sm mb-2">
            <span>Subtotal (sin envío)</span>
            <span>${subtotal.toLocaleString("es-AR")}</span>
          </div>

          <p className="text-xs text-gray-400 mb-4">
            Precio sin impuestos: $
            {(subtotal * 0.82).toLocaleString("es-AR")}
          </p>

  
          <div className="mb-4">
            <p className="text-sm font-semibold mb-2">
              Medios de envío
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tu código postal"
                className="border px-3 py-2 text-sm flex-1"
              />
              <button className="border px-4 text-sm">
                Calcular
              </button>
            </div>

            <p className="text-xs mt-2 text-blue-600 cursor-pointer">
              No sé mi código postal
            </p>
          </div>

 
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${subtotal.toLocaleString("es-AR")}</span>
          </div>

          <p className="text-sm mb-4">
             Cuotas SIN interés con <strong>DÉBITO</strong>
          </p>

          <button
            onClick={handleCheckout}
            disabled={items.length === 0}
            className="w-full bg-black text-white py-3 font-semibold hover:bg-gray-900 transition disabled:opacity-50"
          >
            Iniciar compra
          </button>

          <Link
            href="/productos"
            className="block text-center text-sm mt-4 underline"
          >
            Ver más productos
          </Link>
        </aside>
      </div>
    </main>
  );
}
