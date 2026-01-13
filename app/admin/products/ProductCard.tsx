import Link from "next/link";

type Product = {
  id: string;
  name: string;
  slug: string; // obligatorio
  price: number;
  image: string | null;
  discount: number | null;
  category?: string | null;
  flavor?: string | null;
};


export default function ProductCard({
  product,
}: {
  product: Product;
}) {


  const finalPrice =
    product.discount && product.discount > 0
      ? Math.round(product.price - (product.price * product.discount) / 100)
      : product.price;

  return (
    <Link href={`/productos/${product.slug}`} className="block">
      <article>
        {/* IMAGE */}
        <div className="relative bg-gray-100">
          {product.discount && (
            <span className="absolute top-2 left-2 bg-black text-white text-[10px] px-2 py-1">
              -{product.discount}%
            </span>
          )}

          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              className="h-56 w-full object-contain"
            />
          )}
        </div>

        {/* INFO */}
        <h3 className="mt-3 text-sm leading-snug">
          {product.name}
        </h3>

        <p className="mt-2 text-lg font-bold">
          ${finalPrice.toLocaleString("es-AR")}
        </p>

        {product.discount && (
          <p className="text-xs text-gray-500 line-through">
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
