export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="fixed inset-0 h-screen w-screen bg-neutral-950 flex items-center justify-center px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 max-w-5xl w-full rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(220,38,38,0.25)] bg-neutral-900 border border-neutral-800">

   
        <div className="relative hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-neutral-900 via-neutral-900 to-red-950">
          <div>
            <a
              href="/"
              className="text-sm text-neutral-400 hover:text-white flex items-center gap-1"
            >
              ← Volver al sitio
            </a>

            <h1 className="mt-10 text-4xl font-extrabold text-white uppercase tracking-tight">
              Panel Admin
            </h1>

            <p className="mt-4 text-neutral-400 max-w-sm">
              Control total de productos, suplementos y publicaciones del sistema.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-neutral-300">
              <li className="flex items-center gap-2">
                <span className="text-red-600 font-bold">✔</span>
                Acceso seguro para administradores
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600 font-bold">✔</span>
                Gestión de suplementos y stock
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-600 font-bold">✔</span>
                Publicar u ocultar productos al instante
              </li>
            </ul>
          </div>

          <div className="text-xs text-neutral-400 bg-neutral-900/70 border border-neutral-800 rounded-xl p-4">
            Acceso exclusivo para personal autorizado
          </div>
        </div>

        <div className="flex flex-col justify-center p-10 bg-neutral-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide">
                Iniciar sesión
              </h2>
              <p className="text-sm text-neutral-400">
                Área administrativa
              </p>
            </div>

            <a
              href="/"
              className="text-xs rounded-full border border-neutral-700 px-3 py-1 text-neutral-300 hover:bg-neutral-800 hover:text-white transition"
            >
              Ir al sitio
            </a>
          </div>

          {params?.error && (
            <p className="mb-4 text-sm text-red-500 text-center font-medium">
              Credenciales inválidas
            </p>
          )}

          <form
            method="POST"
            action="/admin/auth"
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium mb-1 text-neutral-300">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-neutral-300">
                Contraseña
              </label>
              <input
                name="password"
                type="password"
                required
                className="w-full rounded-xl bg-neutral-950 border border-neutral-800 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-red-700 text-white py-3 font-extrabold uppercase tracking-wide hover:bg-red-800 transition shadow-lg shadow-red-700/30"
            >
              Entrar al panel
            </button>

            <p className="text-xs text-center text-neutral-500 mt-3">
              ¿Olvidaste tu contraseña? Contactá al administrador.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
