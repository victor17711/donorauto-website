import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/app/_components/providers";
import RootNavbar from "@/app/_components/Navbar";
import TopContactBox from "@/app/_components/TopContactBox";
import {Poppins} from "next/font/google";
import Footer from "@/app/_components/Footer";

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

export const metadata: Metadata = {
  title: "Donor Auto - Evacuator, Asigurare, Chirie Auto, Spălătorie Auto, Service Auto",
  description: "Donor Auto - Evacuator, Asigurare, Chirie Auto, Spălătorie Auto, Service Auto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
          className={`${poppins.className} antialiased`}
      >
      <Providers>
        <TopContactBox/>
        <RootNavbar/>
        <main>
          {children}
        </main>
        <Footer/>
      </Providers>
      </body>
    </html>
  );
}
