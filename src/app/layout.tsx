import type { Metadata } from "next";
import "./globals.css";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Chhota Couture",
  description: "Kidswear India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CurrencyProvider>
          <Navbar />
          <main>{children}</main>
        </CurrencyProvider>
      </body>
    </html>
  );
}
