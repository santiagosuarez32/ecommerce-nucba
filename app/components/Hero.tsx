export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <img
          src="/hero.webp"
          alt="Suplementos deportivos"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <span className="mb-6 inline-flex items-center gap-3 text-sm tracking-widest text-red-500">
            <span className="h-4 w-[3px] bg-red-600" />
            SUPLEMENTACIÓN DEPORTIVA
          </span>

          <h1
            className="
              text-white
              text-4xl
              sm:text-6xl
              md:text-7xl
              lg:text-8xl
              leading-[1.05]
              tracking-wider
            "
          >
            POTENCIÁ
            <br />
            TU RENDIMIENTO
          </h1>

          <p className="mt-6 max-w-xl text-white/85 text-sm sm:text-base tracking-wide">
            Proteínas, creatina y suplementos formulados para fuerza,
            recuperación y crecimiento muscular.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/productos"
              className="
                bg-red-600 px-8 py-4
                text-white text-sm tracking-widest
                hover:bg-red-700 transition
              "
            >
              VER PRODUCTOS
            </a>

            <a
              href="#objetivos"
              className="
                border border-white/40
                px-8 py-4
                text-white text-sm tracking-widest
                hover:bg-white hover:text-black transition
              "
            >
              ELEGIR OBJETIVO
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
