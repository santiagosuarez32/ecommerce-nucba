import Link from "next/link";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string | null;
  slug: string;          
  discount?: number | null;
};

export default function ProductCard({ product }: { product: Product }) {


  const finalPrice =
    product.discount && product.discount > 0
      ? Math.round(product.price - (product.price * product.discount) / 100)
      : product.price;

  return (
    <Link href={`/productos/${product.slug}`} className="block group">
      <article>
        <div className="relative bg-gray-100">
          {product.discount && (
            <span className="absolute top-2 left-2 bg-yellow-400 text-black text-[10px] font-semibold px-2 py-1 z-10">
              {product.discount}% COMPRANDO 2 O MÁS
            </span>
          )}

          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-contain"
            />
          )}
        </div>

        <h3 className="mt-3 text-sm leading-snug text-black">
          {product.name}
        </h3>

        <p className="mt-1 text-lg font-bold text-black">
          ${finalPrice.toLocaleString("es-AR")}
        </p>

        {product.discount && (
          <p className="text-xs text-gray-400 line-through">
            ${product.price.toLocaleString("es-AR")}
          </p>
        )}

        <p className="text-xs text-gray-500">
          6x sin interés
        </p>
      </article>
    </Link>
  );
}
