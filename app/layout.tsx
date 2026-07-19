import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soham Shah — Software Engineer",
  description: "Portfolio of Soham Shah, a software engineer building scalable backend, cloud, and AI-powered products.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
