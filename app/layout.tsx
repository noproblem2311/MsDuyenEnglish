import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Anh Ngữ Ms. Duyên",
  description: "Trung tâm tiếng Anh chất lượng cao - Luyện thi TOEIC, VSTEP, Tiểu học, Lớp 9, Lớp 12",
  keywords: "anh ngữ, tiếng anh, luyện thi, TOEIC, VSTEP, Ms Duyên",
  openGraph: {
    title: "Anh Ngữ Ms. Duyên",
    description: "Trung tâm tiếng Anh chất lượng cao tại Đà Nẵng",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" style={{ background: '#fdf8ff' }}>
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <footer className="text-center py-6 text-sm text-[#2d1b69]/60 border-t border-[#FFC8DD]/30 bg-white">
          © 2026 Anh Ngữ Ms. Duyên · Liên hệ:{" "}
          <a href="tel:0376576708" className="font-semibold text-[#FFAFCC]">
            037 657 6708
          </a>{" "}
          ·{" "}
          <a href="mailto:duyenho983@gmail.com" className="font-semibold text-[#A2D2FF]">
            duyenho983@gmail.com
          </a>
        </footer>
      </body>
    </html>
  );
}
