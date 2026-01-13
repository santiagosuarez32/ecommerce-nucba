export default function ProductGallery() {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-20 w-20 rounded-lg border bg-white p-2 cursor-pointer hover:border-black transition"
          >
            <img
              src={`/products/whey${i}.webp`}
              alt="thumb"
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      <div className="flex-1 rounded-2xl bg-white p-10 shadow">
        <img
          src="/products/whey1.webp"
          alt="ENA Whey Protein"
          className="mx-auto max-h-[520px] object-contain"
        />
      </div>
    </div>
  );
}
