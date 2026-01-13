"use client";

import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section className="bg-black py-24 text-white" id="contacto">
      <div className="mx-auto max-w-7xl px-6">


        <h2 className="mb-16 text-center text-3xl md:text-4xl font-bold tracking-widest">
          CONTACTO
        </h2>

        <div className="grid gap-16 md:grid-cols-2">


          <div className="space-y-8">
            <p className="text-white/70 max-w-md">
              ¿Tenés dudas sobre algún producto, envíos o medios de pago?
              Escribinos y te respondemos a la brevedad.
            </p>

            <div className="space-y-6 text-sm">

              <div className="flex items-center gap-4">
                <FiPhone className="text-xl text-yellow-400" />
                <span>+54 9 11 1234-5678</span>
              </div>

              <div className="flex items-center gap-4">
                <FiMail className="text-xl text-yellow-400" />
                <span>strongsuplementos.vercel.app</span>
              </div>

              <div className="flex items-center gap-4">
                <FiMapPin className="text-xl text-yellow-400" />
                <span>CABA / GBA – Envíos en el día</span>
              </div>

            </div>

       
            <a
              href="https://wa.me/5491112345678"
              target="_blank"
              className="
                inline-flex items-center justify-center
                rounded-full
                bg-yellow-400
                px-10 py-4
                font-bold tracking-widest
                text-black
                hover:bg-yellow-300
                transition
              "
            >
              HABLAR POR WHATSAPP
            </a>
          </div>

   
          <form className="space-y-6">

            <input
              type="text"
              placeholder="Nombre"
              className="
                w-full bg-transparent border-b border-white/30
                py-3 text-sm outline-none
                placeholder:text-white/40
                focus:border-yellow-400
              "
            />

            <input
              type="email"
              placeholder="Email"
              className="
                w-full bg-transparent border-b border-white/30
                py-3 text-sm outline-none
                placeholder:text-white/40
                focus:border-yellow-400
              "
            />

            <textarea
              placeholder="Mensaje"
              rows={4}
              className="
                w-full bg-transparent border-b border-white/30
                py-3 text-sm outline-none
                placeholder:text-white/40
                focus:border-yellow-400
              "
            />

            <button
              type="submit"
              className="
                mt-6 w-full
                bg-white text-black
                py-4
                font-bold tracking-widest
                hover:bg-neutral-200
                transition
              "
            >
              ENVIAR MENSAJE
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
