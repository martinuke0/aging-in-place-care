import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aging in Place Care",
  description: "Match families with reliable caregivers for seniors",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between">
            <h1 className="text-xl font-bold text-teal-700">Aging in Place</h1>
            <div className="space-x-4">
              <a href="/">Home</a>
              <a href="/caregivers">Caregivers</a>
              <a href="/request">Request Care</a>
            </div>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
