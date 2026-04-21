import "./globals.css";
import Navbar from "@/components/Navbar"; // Adjust path as needed
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // match Yahoo feel
  variable: "--font-inter", // optional (for advanced use)
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"className={inter.variable}>
     <body className={inter.className}>
        <Navbar /> 
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}