"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();

  const totalItems = items.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { label: "INICIO", href: "/" },
    { label: "PRODUCTOS", href: "/productos" },
    { label: "OBJETIVOS", href: "/#objetivos" },
    { label: "CONTACTO", href: "/#contacto" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-neutral-950/95 backdrop-blur border-b border-neutral-800">
        <nav className="mx-auto max-w-7xl px-8 h-20 flex items-center justify-between text-white">

          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Supplements"
              width={160}
              height={40}
              priority
              className="h-13 w-auto"
            />
          </Link>

          <ul className="hidden md:flex gap-10">
            {links.map((link) => (
              <li key={link.label} className="relative group">
                <Link
                  href={link.href}
                  className="text-sm tracking-widest transition-all duration-300
                             group-hover:text-red-500
                             group-hover:tracking-[0.2em]"
                >
                  {link.label}
                </Link>

                <span
                  className="absolute left-1/2 -bottom-2 h-[2px] w-0
                             bg-red-600 transition-all duration-300
                             group-hover:w-full group-hover:left-0"
                />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">

            <Link
              href="/carrito"
              className="relative hover:text-red-500 transition"
              aria-label="Carrito"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span
                  className="absolute -top-2 -right-2 bg-red-600 text-white
                             text-[10px] font-bold rounded-full h-5 w-5
                             flex items-center justify-center"
                >
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="md:hidden"
              aria-label="Abrir menú"
            >
              <Menu size={32} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 text-white"
          >
            <div className="flex items-center justify-between px-8 h-20 border-b border-neutral-800">
              <Image
                src="/logo.png"
                alt="Supplements"
                width={160}
                height={40}
                className="h-8 w-auto"
              />

              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
              >
                <X size={32} />
              </button>
            </div>

            <motion.ul
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mt-24 flex flex-col items-center gap-10"
            >
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-xl tracking-widest hover:text-red-500 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <Link
                href="/carrito"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 text-xl tracking-widest"
              >
                <ShoppingCart size={26} />
                CARRITO
                {totalItems > 0 && (
                  <span
                    className="bg-red-600 text-white text-xs font-bold
                               rounded-full px-2 py-0.5"
                  >
                    {totalItems}
                  </span>
                )}
              </Link>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
