import { prisma } from "@/lib/prisma";
import AddToCartButton from "./AddToCartButton";
import Link from "next/link";
import { ShieldCheck, RefreshCcw } from "lucide-react";


export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
  });

  if (!product) {
    return (
      <div className="pt-40 text-center text-gray-500">
        Producto no encontrado
      </div>
    );
  }

  const finalPrice =
    product.discount && product.discount > 0
      ? Math.round(
          product.price - (product.price * product.discount) / 100
        )
      : product.price;

  return (
    <main className="bg-white pt-32 pb-20 text-black">
      <div className="mx-auto max-w-6xl px-6">

        <nav className="mb-6 text-xs text-gray-400">
          <Link href="/">Inicio</Link> &gt;{" "}
          <Link href="/productos">Suplementos</Link>
          {product.category && <> &gt; {product.category}</>}
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          <div className="bg-gray-100 p-10 relative">
            {product.discount && (
              <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1">
                {product.discount}% OFF comprando 2 o más
              </span>
            )}

            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className="w-full object-contain"
              />
            )}
          </div>

          <div>
            <p className="text-xs text-gray-400 mb-1">
              +50 vendidos
            </p>

            <h1 className="text-3xl font-bold mb-4">
              {product.name}
            </h1>

            <div className="mb-4">
              <p className="text-3xl font-extrabold">
                ${finalPrice.toLocaleString("es-AR")}
              </p>

              {product.discount && (
                <p className="text-sm text-gray-400 line-through">
                  ${product.price.toLocaleString("es-AR")}
                </p>
              )}

              <p className="text-sm text-gray-500 mt-1">
                Precio sin impuestos $
                {(finalPrice / 1.21).toFixed(2)}
              </p>
            </div>

            <p className="text-sm mb-4">
              <span className="inline-block rounded bg-pink-100 text-pink-600 px-2 py-0.5 text-xs font-bold mr-2">
                GO
              </span>
              Cuotas <strong>SIN interés</strong> con <strong>DÉBITO</strong>
            </p>

            <AddToCartButton
              product={{
                id: product.id,
                name: product.name,
                price: finalPrice,
                image: product.image,
              }}
            />

<div className="mt-6 space-y-4 text-sm text-gray-600">
  <div className="flex items-start gap-3">
    <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5" />
    <span>
      <strong>Compra protegida</strong>
      <br />
      Tus datos cuidados durante toda la compra.
    </span>
  </div>

  <div className="flex items-start gap-3">
    <RefreshCcw className="h-5 w-5 text-gray-700 mt-0.5" />
    <span>
      <strong>Cambios y devoluciones</strong>
      <br />
      Si no te gusta, podés cambiarlo o devolverlo.
    </span>
  </div>
</div>

          </div>
        </div>

        {product.description && (
          <div className="mt-20 max-w-4xl">
            <h2 className="mb-4 text-lg font-bold">
              Descripción
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
