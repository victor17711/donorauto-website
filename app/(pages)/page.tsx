import {Image} from "@nextui-org/image";
import {Avatar, AvatarGroup, Button} from "@nextui-org/react";
import HomeCard from "@/app/_components/HomeCard";
import PredHeader from "@/app/_components/PredHeader";
import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {Review} from "@/app/types";
import TestimonialsSection from "@/app/_components/TestimonialsSection";
import LatestCarsSection from "@/app/_components/LatestCarsSection";
import Ellipse from "@/app/_components/Ellipse";
import {carCardsArr} from "@/app/lib/constants";
import React from "react";
import Link from "next/link";

const servicesArr = [
  {
    image: "/tow-truck.svg",
    imageAlt: "Evacuator Auto",
    text: "Servicii rapide și sigure de tractare",
    buttonText: "Evacuator",
    buttonLink: "/services/car-evacuation",
  },
  {
    image: "/tow-truckd.svg",
    imageAlt: "Asigurări Auto",
    text: "Asigurări RCA și CASCO personalizate",
    buttonText: "Detalii",
    buttonLink: "/services/insurance",
  },
  {
    image: "/key.svg",
    imageAlt: "Chirie Auto",
    text: "Închirieri auto accesibile pentru toți",
    buttonText: "Arendează maşina",
    buttonLink: "/services/rent",
    extended: true,
  },
  {
    image: "/service.svg",
    imageAlt: "Service Auto",
    text: "Reparații și întreținere auto profesionale",
    buttonText: "Detalii",
    buttonLink: "https://donorauto-autoservice.md/wp/",
    extended: true,
  },
  {
    image: "/tow-truck.svg",
    imageAlt: "Tractari Mașini",
    text: "Tractare eficientă pentru orice situație",
    buttonText: "Rental Car",
    buttonLink: "/services/rent/details",
  },
  {
    image: "/tow-truckd.svg",
    imageAlt: "Închirieri Vehicule",
    text: "Vehicule specializate pentru orice nevoie",
    buttonText: "Rental Car",
    buttonLink: "/services/rent",
  },
];

const insuranceCards = [
  {
    image: "/icon-search.svg",
    imageAlt: "RCA",
    imgBackgroundColor: "bg-[#EE4343]",
    title: "Asigurare RCA",
    text: "Protecție obligatorie pentru vehiculul tău. Asigură-te că ești în conformitate cu legislația în vigoare.",
  },
  {
    image: "/tow-truckd.svg",
    imageAlt: "CASCO",
    imgBackgroundColor: "bg-[#EE4343]",
    title: "Asigurare CASCO",
    text: "Siguranță completă pentru vehiculul tău în caz de furt sau daune. Alege protecția completă.",
  },
  {
    image: "/service.svg",
    imageAlt: "Cartea Verde",
    imgBackgroundColor: "bg-[#4361EE]",
    title: "Asigurare Cartea Verde",
    text: "Călătorește liniștit în afara țării cu asigurarea internațională Cartea Verde.",
  },
]

const reviewsMap: Review[] = [
  {
    textContent: "Am avut o experiență excelentă cu Donor Auto! Serviciul de tractări auto a fost rapid și profesionist. Recomand cu încredere tuturor!",
    author: "Ion Popescu",
    avatar: "#",
    rating: 5
  },
  {
    textContent: "Echipa Donor Auto m-a ajutat să obțin asigurarea RCA fără complicații. Sunt foarte mulțumită de serviciile lor prietenoase și eficiente.",
    author: "Maria Ciobanu",
    avatar: "#",
    rating: 5
  },
  {
    textContent: "Am închiriat o mașină de la Donor Auto pentru o călătorie în weekend și totul a decurs perfect. Mașină în stare impecabilă și prețuri accesibile!",
    author: "Vasile Rusu",
    avatar: "#",
    rating: 5
  }
]

export default function Page() {

  return (
      <div className="mt-5 bg-black">
        {/*--------Section 1----------*/}
        <SectionWrapper className={"flex flex-wrap gap-6 bg-black pt-14 justify-between pb-56"}>
          {servicesArr.map(({image, imageAlt, text, buttonText, extended, buttonLink}, index) =>
            <HomeCard key={index} image={image} imageAlt={imageAlt} text={text} buttonText={buttonText} extended={extended} buttonLink={buttonLink}/>
          )}
          <div className="flex flex-col sm:flex-row w-full gap-6 justify-center">
            <div className="bg-white px-9 py-4 rounded-full flex gap-3 justify-center">
              <AvatarGroup size="sm" isBordered>
                <Avatar classNames={{base: "ring-white ring-offset-white"}}
                        src="https://i.pravatar.cc/150?u=a042581f4e29026024d"/>
                <Avatar classNames={{base: "ring-white ring-offset-white"}}
                        src="https://i.pravatar.cc/150?u=a04258a2462d826712d"/>
                <Avatar classNames={{base: "ring-white ring-offset-white"}}
                        src="https://i.pravatar.cc/150?u=a042581f4e29026704d"/>
                <Avatar classNames={{base: "ring-white ring-offset-white"}}
                        src="https://i.pravatar.cc/150?u=a04258114e29026302d"/>
                <Avatar classNames={{base: "ring-white ring-offset-white"}}
                        src="https://i.pravatar.cc/150?u=a04258114e29026702d"/>
              </AvatarGroup>
              <p className="text-lg text-black font-medium">
                72+ Clienţi <br/> Mulţumiţi
              </p>
            </div>
            <div className="bg-white px-9 py-4 rounded-full flex gap-3 justify-center">
              <Avatar classNames={{base: "bg-white"}} src="/highlinder-main.svg" size="lg"/>
              <p className="text-lg text-black font-medium md:mr-10">
                200+ Mașini <br/>
                Pentru chirie
              </p>
            </div>
          </div>
          <Ellipse className="top-[787px] left-[43px]" size={100} rotate={30} transparent/>
          <Ellipse className="top-[10px] right-[60px]" size={60} rotate={120} />
        </SectionWrapper>
        {/*----------Section 2-----------*/}
        <SectionWrapper extended className="flex-col flex md:flex-row gap-9 mb-44 items-center md:items-end">
          <div className="flex flex-col gap-4 w-full md:max-w-[47%]">
            <PredHeader text={"CINE NOI SUNTEM?"} />
            <H2>
              Servicii Auto de Încredere pentru Tine.
            </H2>
            <p className="leading-loose">
              Avem o experiență vastă, începând din anul 2008, compania noastră își creează o
              imagine pozitivă, satisfăcând toate dorințele clienților noștri: servicii de calitate, prețuri accesibile,
              intervenție rapidă pe care o oferim zi și noapte.
            </p>
            <div className="bg-white p-7 pr-14 rounded-default items-center flex gap-6 mt-5 md:w-[80%]">
              <Image src="/icon-smart-home.svg" className="min-w-10 min-h-10" alt="smart home"/>
              <div className="text-white flex flex-col gap-2">
                <h3 className="text-lg font-medium text-[#EE4343]">Tractări Auto Non-Stop</h3>
                <p className="text-[#808080]">
                  DonorAuto oferă tractări auto rapide și eficiente, disponibile 24/7 în orice colț al țării, exact când ai nevoie.
                </p>
              </div>
            </div>
            <div className="bg-white p-7 pr-14 rounded-default items-center flex gap-6 mt-5 md:w-[80%]">
              <Image src="/icon-user-octagon.svg" className="min-w-10 min-h-10" alt="smart home"/>
              <div className="text-white flex flex-col gap-2">
                <h3 className="text-lg font-medium text-[#EE4343]">Asigurări Auto Personalizate</h3>
                <p className="text-[#808080]">
                  Beneficiază de asigurări RCA și CASCO adaptate nevoilor tale. DonorAuto îți oferă soluții complete și suport dedicat.
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-5">
            <Image src="/car-service-background.jpeg" className="object-cover rounded-default" width={280} height={500} alt="Polishing car"/>
            <div className="flex flex-col gap-5 md:translate-y-[-67px]">
              <Image src="/insurance-background.png" className="object-cover rounded-default" width={277} height={280} alt="Insurance car"/>
              <Image src="/car-rent-background.png" className="object-cover rounded-default" width={277} height={180} alt="Rent car"/>
            </div>
          </div>
          <Ellipse className="top-[10px] right-[16%]" size={60} rotate={120} />
          <Ellipse className="top-[80%] right-[16%]" size={60} rotate={120} transparent/>
        </SectionWrapper>
        {/*----------Section 3-----------*/}
        <LatestCarsSection items={carCardsArr}/>
        {/*----------Section 4-----------*/}
        <SectionWrapper extended className="flex items-center text-center flex-col gap-10 bg-[#410000] pt-24 pb-14 bg-[url('/circles-background.svg')] bg-no-repeat bg-center">
          <p className="text-lg font-medium tracking-widest">
            ASIGURARE
          </p>
          <H2>
            Aici puteți comanda orice tip de Asigurare
          </H2>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 lg:gap-12">
            {insuranceCards.map(({image, imageAlt, imgBackgroundColor, title, text}) =>
                <div key={title} className="bg-white p-8 md:12 lg:p-16 rounded-default items-center text-center flex flex-col gap-6">
                  <div className={`h-[90px] w-[90px] rounded-full ${imgBackgroundColor} flex justify-center items-center`}>
                    <Image radius="none" width={40} height={40} src={image} alt={imageAlt}/>
                  </div>
                  <div className="text-white flex flex-col gap-2">
                    <h3 className="text-lg font-medium text-black">
                      {title}
                    </h3>
                    <p className="text-[#808080]">
                      {text}
                    </p>
                  </div>
                </div>
            )}
          </div>
          <Link href={'/services/insurance'}>
            <Button
                radius="full"
                size="lg"
                className="bg-white text-primary text-base font-semibold border-secondary border-1"
            >
              Detalii
            </Button>
          </Link>
        </SectionWrapper>
        {/*----------Section 5-----------*/}
        <TestimonialsSection reviews={reviewsMap}/>
      </div>
  );
};