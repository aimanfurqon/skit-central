import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SKIT Central | Mini ERP",
  description: "Internal management system for SKIT brand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "dark", jakarta.variable)}
    >
      <body className="min-h-full bg-background text-foreground font-sans">
        {children}
        <Toaster position="top-right" expand={false} richColors />
      </body>
    </html>
  );
}
