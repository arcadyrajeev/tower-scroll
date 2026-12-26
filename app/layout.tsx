import type { Metadata } from "next";
import "./globals.css";

import "@fontsource-variable/outfit";

export const metadata: Metadata = {
  title: "Watch it get built",
  description: "From blueprint to finished tower.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
