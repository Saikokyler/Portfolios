import type { Metadata } from "next";
import Motion from "../components/Motion";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Portfolio Matias Tenenbaum",
  description: "Portfolio en construcción.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Motion />
        {children}
      </body>
    </html>
  );
}
