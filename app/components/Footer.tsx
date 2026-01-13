"use client";

import Image from "next/image";
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 md:grid-cols-4">

          <div>
            <Image
              src="/logo.png"
              alt="Supplements"
              width={180}
              height={40}
              className="h-17 w-auto"
            />

            <p className="mt-6 text-sm text-white/70 leading-relaxed">
              Suplementación deportiva de alta calidad para potenciar
              fuerza, rendimiento y recuperación.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold tracking-widest text-white">
              NAVEGACIÓN
            </h4>

            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="/" className="hover:text-white transition">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/productos" className="hover:text-white transition">
                  Productos
                </a>
              </li>
              <li>
                <a href="/#objetivos" className="hover:text-white transition">
                  Objetivos
                </a>
              </li>
              <li>
                <a href="/#contacto" className="hover:text-white transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold tracking-widest text-white">
              CONTACTO
            </h4>

            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-center gap-3">
                <FiMapPin />
                Buenos Aires, Argentina
              </li>
              <li className="flex items-center gap-3">
                <FiPhone />
                +54 11 5555-5555
              </li>
              <li className="flex items-center gap-3">
                <FiMail />
                contacto@supplements.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold tracking-widest text-white">
              SEGUINOS
            </h4>

            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full border border-white/30 p-3
                           hover:bg-white hover:text-black transition"
              >
                <FiInstagram />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="rounded-full border border-white/30 p-3
                           hover:bg-white hover:text-black transition"
              >
                <FiFacebook />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="rounded-full border border-white/30 p-3
                           hover:bg-white hover:text-black transition"
              >
                <FiTwitter />
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50 tracking-widest">
        © {new Date().getFullYear()} SUPPLEMENTS — TODOS LOS DERECHOS RESERVADOS
      </div>

    </footer>
  );
}
