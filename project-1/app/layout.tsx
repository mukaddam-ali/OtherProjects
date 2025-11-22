import type { Metadata } from "next";
import { Lato } from "next/font/google";
import Navigation from "@/components/Navigation";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Historic Tours of Texas",
  description: "Discover the rich history of Texas with our guided tours. Book your journey today.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Allow zooming for accessibility
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="bg-background text-text-primary font-sans antialiased flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-primary text-white py-12 text-center">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-lg">&copy; {new Date().getFullYear()} Historic Tours of Texas. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
