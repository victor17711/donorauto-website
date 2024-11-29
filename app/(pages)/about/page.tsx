import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {Image} from "@nextui-org/image";
import PredHeader from "@/app/_components/PredHeader";
import {FaCheckCircle} from "react-icons/fa";
import {Button} from "@nextui-org/react";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Despre Noi - Donor Auto | Servicii Profesionale pentru Tine și Mașina Ta",
  description: "Află despre Donor Auto, lider în servicii auto din Moldova. Oferim tractări auto non-stop, asigurări, spălătorii și servicii complete pentru mașina ta. Din 2008 suntem alături de clienți.",
  keywords: "despre noi, Donor Auto, tractări auto, asigurări auto, chirie auto, spălătorie auto, service auto, Moldova, Chișinău, servicii profesionale auto, istorie Donor Auto",
  openGraph: {
    title: "Despre Noi - Donor Auto | Lider în Servicii Auto",
    description: "Descoperă Donor Auto, o companie cu tradiție în servicii auto, oferind soluții complete pentru mașina ta: tractări auto, asigurări, spălătorii și multe altele.",
    url: "https://donorauto.md/about",
    siteName: "Donor Auto",
    images: [
      {
        url: "https://donorauto.md/project-logo.svg",
        width: 1200,
        height: 630,
        alt: "Echipa Donor Auto oferă servicii auto complete în Moldova.",
      },
    ],
    locale: "ro_MD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Despre Noi - Donor Auto",
    description: "Servicii auto de calitate din 2008: tractări auto non-stop, asigurări auto și multe altele. Descoperă istoria noastră.",
    images: ["https://donorauto.md/project-logo.svg"],
  },
};


export default function Page() {

  return (
      <>
        <SectionWrapper className="mt-[40px] pb-[180px]">
          <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
            Despre Noi
          </HeaderWithBackground>
          <div className="flex relative z-[5] md:gap-44 lg:gap-56 mt-[93px] flex-col md:flex-row">
            <div className="">
              <Image className="rounded-[150px] max-w-[330px] sm:max-w-[387px] sm:max-h-[532px]" src="/woman-in-a-car-1.jpg" alt="woman in a car"/>
              <Image classNames={{wrapper: "absolute top-[207px] left-[190px] sm:left-[231px]"}} className="rounded-[100px] max-w-[234px] sm:max-w-[284px] sm:max-h-[391px]" src="/woman-in-a-car-2.jpg" alt="woman in a car"/>
              <Image classNames={{wrapper: "absolute top-[50px] left-[350px] sm:top-[80px] sm:left-[440px]"}} className="min-w-[74px] min-h-[74px]" src="/prev-text-star.svg" alt="star" />
              <Image classNames={{wrapper: "absolute top-[470px] sm:top-[550px] left-[50px] sm:left-[110px]"}} className="min-w-[72px] min-h-[64px]" src="/star.svg" alt="star" />
            </div>
            <div className="md:w-[48%] lg:pr-24 pt-20">
              <PredHeader text={"DESPRE NOI"} />
              <H2 className="mt-6">
                Your trusted partner
              </H2>
              <p className={`${plusJakartaSansFont.className} font-medium mt-5 leading-relaxed`}>
                Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion
                consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam sit amet cursus ante
                sollicitudin velen fermen morbinetion consesua the risus consequation the porttiton.
              </p>
              <ul className="mt-10 leading-[40px] font-medium ml-2">
                <li className="flex gap-3 items-center">
                  <FaCheckCircle size={20} className="text-primary"/>
                  24/7 Roadside Assistance
                </li>
                <li className="flex gap-3 items-center">
                  <FaCheckCircle size={20} className="text-primary"/>
                  Free Cancellation & Return
                </li>
                <li className="flex gap-3 items-center">
                  <FaCheckCircle size={20} className="text-primary"/>
                  Rent Now Pay When You Arrive
                </li>
              </ul>
            </div>
          </div>
        </SectionWrapper>
        <SectionWrapper className="flex flex-col gap-16 mb-28">
          <div className="flex flex-col items-center">
            <PredHeader text="VIZIUNEA NOASTRĂ"/>
            <H2 className="mt-4 text-center">
              Your trusted partner
            </H2>
            <div className="flex gap-3 sm:gap-7 rounded-full bg-[#252525] p-[10px] mt-8">
              <Button
                  radius="full"
                  className="bg-primary font-medium sm:font-semibold text-lg sm:text-[24px] py-4 sm:py-6 w-[110px] sm:w-[172px]"
                >
                Lorem
              </Button>
              <Button
                  radius="full"
                  className="bg-black font-medium sm:font-semibold text-lg sm:text-[24px] py-4 sm:py-6 w-[110px] sm:w-[172px]"
              >
                Lorem
              </Button>
              <Button
                  radius="full"
                  className="bg-black font-medium sm:font-semibold text-lg sm:text-[24px] py-4 sm:py-6 w-[110px] sm:w-[172px]"
              >
                Lorem
              </Button>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
            <div className="flex-col md:w-[48%]">
              <PredHeader text="LOREM IPSUM"/>
              <H2 className="mt-4">
                Lorem ipsun pretium
              </H2>
              <p className={`${plusJakartaSansFont.className} font-medium mt-4`}>
                Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion
                consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam sit amet cursus ante
                sollicitudin velen fermen morbinetion consesua the risus consequation the porttiton.
              </p>
              <ul className="mt-16 leading-[40px] font-medium ml-2">
                <li className="flex gap-3 items-center">
                  <FaCheckCircle size={20} className="text-primary"/>
                  24/7 Roadside Assistance
                </li>
                <li className="flex gap-3 items-center">
                  <FaCheckCircle size={20} className="text-primary"/>
                  Free Cancellation & Return
                </li>
                <li className="flex gap-3 items-center">
                  <FaCheckCircle size={20} className="text-primary"/>
                  Rent Now Pay When You Arrive
                </li>
              </ul>
            </div>
            <Image className="rounded-default" src="/car-service-background.jpeg" alt="car service" />
          </div>
        </SectionWrapper>
      </>
  );
};