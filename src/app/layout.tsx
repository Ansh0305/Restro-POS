import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoodTown - Restaurant POS Management System",
  description: "Modern Restaurant POS and Operations Dashboard inspired by FoodTown",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full font-sans bg-[#f8fafc] text-gray-900">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
