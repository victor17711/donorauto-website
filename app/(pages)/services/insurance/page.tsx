import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import CarServiceCards from "@/app/_components/CarServiceCards";
import {Image} from "@nextui-org/image";
import TestimonialsSection from "@/app/_components/TestimonialsSection";
import {Review} from "@/app/types";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Servicii de Asigurare Auto | Donor Auto",
  description: "Alege serviciile de asigurare auto oferite de Donor Auto. Oferim asigurări RCA și CASCO, consultanță și soluții personalizate. Contactează-ne pentru mai multe detalii.",
  keywords: "asigurări auto, RCA, CASCO, servicii asigurare, Donor Auto asigurare, consultanță asigurări, Moldova, Chișinău, prețuri asigurare auto",
  openGraph: {
    title: "Servicii de Asigurare Auto | Donor Auto",
    description: "Donor Auto oferă asigurări RCA și CASCO pentru vehiculul tău. Beneficiază de suport rapid și soluții personalizate pentru nevoile tale.",
    url: "https://donorauto.md/services/insurance",
    siteName: "Donor Auto",
    images: [
      {
        url: "https://donorauto.md/project-logo.svg",
        width: 1200,
        height: 630,
        alt: "Servicii de Asigurare Auto Donor Auto - RCA și CASCO",
      },
    ],
    locale: "ro_MD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicii de Asigurare Auto | Donor Auto",
    description: "Oferim asigurări RCA și CASCO pentru vehiculul tău. Contactează Donor Auto pentru soluții personalizate și suport rapid.",
    images: ["https://donorauto.md/project-logo.svg"],
  },
};

const insurancesArr = [
  {
    image: "bg-[url(/house-background.jpeg)]",
    title: "LOCUINŢA",
    text: "ASIGURARE",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: "/services/insurance",
    titleClass: "xl:text-[43px]"
  },
  {
    image: "bg-[url(/doctor-background.jpeg)]",
    title: "MEDICALĂ COMPLEXĂ",
    text: "ASIGURARE",
    width: "w-[100%] md:w-[48%] lg:w-[58%]",
    href: "/rent",
    titleClass: "xl:text-[43px]"
  },
  {
    image: "bg-[url(/insurance-background.png)]",
    title: "RCA",
    text: "ASIGURARE",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/service",
    titleClass: "xl:text-[43px]"
  },
  {
    image: "bg-[url(/car-rent-background.png)]",
    title: "CASCO",
    text: "ASIGURARE",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/evacuator",
    titleClass: "xl:text-[43px]"
  },
  {
    image: "bg-[url(/car-service-background.jpeg)]",
    title: "CARTE VERDE",
    text: "ASIGURARE",
    width: "w-[100%] lg:w-[38%]",
    href: "/car-wash",
    titleClass: "xl:text-[43px]"
  }
]

const section2Cards = [
  {
    icon: "/icon-heart.svg",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus. "
  },
  {
    icon: "/icon-shield.svg",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus. "
  },
  {
    icon: "/icon-money.svg",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus. "
  },
]

const reviewsArr: Review[] = [
  {
    textContent: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    author: "Barbara D. Smath",
    avatar: "#",
    rating: 4
  },
  {
    textContent: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    author: "John D. Smith",
    avatar: "#",
    rating: 5
  },
  {
    textContent: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    author: "Jasmin D. Smuth",
    avatar: "#",
    rating: 5
  }
]

export default async function Page() {

 return (
  <>
   <SectionWrapper extended className="mt-[68px]">
     <H2 className="text-center md:px-30%">
       Aici puteți comanda orice tip de Asigurare
     </H2>
     <CarServiceCards items={insurancesArr} className="mt-[68px] mb-[130px]"/>
   </SectionWrapper>
    <SectionWrapper extended className="flex flex-col md:flex-row gap-[25px] justify-center">
      {section2Cards.map(({icon, text, title}, index) =>
          <div key={index} className="flex flex-col items-center justify-center p-[30px] xl:p-[60px] bg-white rounded-default md:w-[32%]">
            <div
                className="flex items-center justify-center bg-primary rounded-full w-[90px] h-[90px] shadow-[4px_10px_30px] shadow-primary/50">
              <Image src={icon} alt="heart icon" radius="none" className="w-[48px] h-[48px]"/>
            </div>
            <h4 className="font-medium text-xl text-black mt-[30px]">
              {title}
            </h4>
            <p className="text-[#808080] mt-[20px] text-center leading-[26px]">
              {text}
            </p>
          </div>
      )}
    </SectionWrapper>
    <TestimonialsSection reviews={reviewsArr} />
  </>
 );
};