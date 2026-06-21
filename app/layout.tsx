import type { Metadata } from "next";
import "./globals.css";
import { config } from "@/lib/config";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: `${config.personal.name} | ${config.personal.title}`,
  description: config.personal.shortBio,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/jko3bpw.css" />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
