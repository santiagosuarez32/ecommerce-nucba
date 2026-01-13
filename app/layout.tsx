import type { Metadata } from "next";
import "./globals.css";
import { Chakra_Petch } from "next/font/google";
import { CartProvider } from "./context/CartContext";
import PublicLayout from "./PublicLayout";


export const metadata: Metadata = {
  title: {
    default: "Strong Suplementos | Proteínas, Creatinas y Rendimiento",
    template: "%s | Strong Suplementos",
  },
  description:
    "Tienda online de suplementos deportivos. Proteínas, creatinas y productos para mejorar el rendimiento físico.",
  applicationName: "Strong Suplementos",
};


const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chakra",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={chakra.variable}>
      <body className="font-chakra bg-black text-white antialiased">
        <CartProvider>
          <PublicLayout>{children}</PublicLayout>
        </CartProvider>
      </body>
    </html>
  );
}
