import { Inter, Inter_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const InterMono = Inter_Mono({
  variable: "--font-inter-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Recuperação Next",
  description: "Bruno Gustavo Kannenberg",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <Header />
      <body>{children}</body>
      <Footer/>
    </html>
  );
}
