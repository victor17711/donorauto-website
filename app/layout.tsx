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
    description: "Descoperă Donor Auto - soluția completă pentru Evacuator, Asigurare, Chirie Auto, Spălătorie Auto și Service Auto. Servicii de calitate la cele mai bune prețuri.",
    keywords: "evacuator, asigurare auto, chirie auto, spălătorie auto, service auto, Moldova, Chișinău, Donor Auto, reparații auto, închirieri mașini, servicii auto",
    openGraph: {
        title: "Donor Auto - Servicii Complete Auto",
        description: "Evacuator, Asigurare, Chirie Auto, Spălătorie Auto și Service Auto. Află mai multe despre serviciile noastre de top.",
        url: "https://donorauto.md",
        siteName: "Donor Auto",
        images: [
            {
                url: "https://donorauto.md/project-logo.svg",
                width: 1200,
                height: 630,
                alt: "Donor Auto - Servicii Complete Auto",
            },
        ],
        locale: "ro_MD",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Donor Auto - Servicii Complete Auto",
        description: "Servicii auto profesionale în Moldova: evacuator, asigurare, chirie auto și multe altele.",
        images: ["https://donorauto.md/project-logo.svg"],
    },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body
          className={`${poppins.className} antialiased h-full`}
      >
      <Providers>
        <TopContactBox/>
        <RootNavbar/>
        <main className="flex-grow">
            {children}
        </main>
        <Footer/>
      </Providers>
      </body>
    </html>
  );
}
