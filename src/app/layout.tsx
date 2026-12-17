import type { Metadata } from "next";
import type { ReactNode } from "react";
import NavBar from "@/components/NavBar";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Maaaaax", template: "%s · Maaaaax" },
  description: "Working with computers.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-serif">
        <div className="ml-4 mt-4 fixed top-0 z-40 bg-black">
          <NavBar />
        </div>
        <main className="flex flex-col md:flex-row">
          <div className="w-full pt-20 md:w-2/3 md:pt-4 lg:w-3/4">{children}</div>
          <Sidebar />
        </main>
      </body>
    </html>
  );
}
