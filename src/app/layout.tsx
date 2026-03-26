import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "File Upload & Form Mapper",
  description: "Upload static sites, auto-detect forms, and configure SEO",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
