import type { Metadata } from "next";
import "./globals.css";

import Providers from "@/providers";

export const metadata: Metadata = {
  title: "OdinBooks",
  description: "Seek knowledge by the eye of Odin, god of wisdom",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <Providers>
        <body className="flex min-h-full flex-col">{children}</body>
      </Providers>
    </html>
  );
}
