import { SessionProvider } from "next-auth/react";
import { CartProvider } from "./context/CartContext";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export default function RootLayer({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-pink-50 min-h-screen">
        <SessionProvider>
          <CartProvider>
            <Navbar />
            <main>{children}</main>
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}