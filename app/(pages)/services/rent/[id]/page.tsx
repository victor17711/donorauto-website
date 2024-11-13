import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {CarDetails} from "@/app/types";
import {Plus_Jakarta_Sans} from "next/font/google";
import {Divider} from "@nextui-org/react";
import {Image} from "@nextui-org/image";
import PriceCalculatorForm from "@/app/(pages)/services/rent/[id]/_components/PriceCalculatorForm";
import ImageSlider from "@/app/_components/ImageSlider";
import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {FaCheckCircle} from "react-icons/fa";
import CarCardsList from "@/app/_components/CarCardsList";
import {carCardsArr} from "@/app/lib/constants";


interface Props{
  params: {id: string}
}

const carDetails: CarDetails = {
  id: "io930IF9",
  brand: "Skoda",
  doors: 4,
  seats: 4,
  airConditioner: true,
  suitcases: 4,
  transmission: "Auto",
  price: "120 €",
  year: 2014,
  images: [
      "https://images.bidcar.eu/car/36442/1985416_img.jpg?v=1707837754",
      "https://images.bidcar.eu/image/36442/car-1985416_02.jpg?v=1707833770",
      "https://images.bidcar.eu/image/36442/car-1985416_03.jpg?v=1707834442",
      "https://images.bidcar.eu/image/36442/car-1985416_04.jpg?v=1707834443",
      "https://images.bidcar.eu/image/36442/car-1985416_05.jpg?v=1707834443",
  ],
  facilities: [
      "Music System", "Toolkit", "Abs System", "Bluetooth", "Full Boot Space",
      "Usb Charger", "Aux Input", "Spare Tyre", "Power Steeering", "Power Windows"
  ]
}

const carDetailsCard: {
  icon: string,
  title: string,
  key: (keyof CarDetails)
}[] = [
  {
    icon: "/icon-car-door.svg",
    title: "Uşi",
    key: "doors"
  },
  {
    icon: "/icon-passengers.svg",
    title: "Pasageri",
    key: "seats"
  },
  {
    icon: "/icon-transmission.svg",
    title: "Cutia de viteză",
    key: "transmission"
  },
  {
    icon: "/icon-age.svg",
    title: "Anul",
    key: "year"
  },
  {
    icon: "/icon-aircondition.svg",
    title: "Condiţioner",
    key: "airConditioner"
  },
  {
    icon: "/icon-bags.svg",
    title: "Bagaje",
    key: "suitcases"
  }
]

const plusJakartaSansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500']
})

export default async function Page({}: Props) {
  
 return (
  <>
    <SectionWrapper className="mt-10 mb-24">
      <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
        {carDetails.brand}
      </HeaderWithBackground>
      <div className="flex flex-col md:flex-row gap-8 md:gap-[5%] mt-8 md:mt-16">
        {/*-------------Column 1---------------*/}
        <div className="md:w-[35%]">
          <div className="flex flex-col rounded-default p-5 lg:pl-[30px] lg:pr-[50px] lg:pb-[38px] lg:pt-[30px] bg-[#252525] gap-8">
            <p className="font-medium text-[50px] ml-12 mb-[-25px]">
              {carDetails.price} <span
                className={`${plusJakartaSansFont.className} text-[#A9A9A9] text-base`}>/ZI</span>
            </p>
            <Divider/>
            <ul className="flex flex-col gap-6 ml-2">
              {carDetailsCard.map(item =>
                  <li key={item.title} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Image radius="none" src={item.icon} alt={item.title} className="h-[30px] w-[30px]"/>
                      {item.title}
                    </div>
                    {typeof carDetails[item.key] === "boolean"
                        ? carDetails[item.key] ? "Da" : "Nu"
                        : carDetails[item.key]}
                  </li>
              )}
            </ul>
            <Divider/>
          </div>
          <PriceCalculatorForm price={parseFloat(carDetails.price)} className="mt-8 md:mt-16 w-full"/>
        </div>
        {/*-------------Column 2---------------*/}
        <div className="flex flex-col gap-8 md:w-[60%]">
          <ImageSlider images={carDetails.images} />
          <div className="flex flex-col sm:flex-row gap-3 rounded-default justify-between border-1 border-[#151515] p-6 lg:pr-20">
            <div className="flex gap-4">
              <Image src="/icon-speed-limit.png" alt="speed limit"  className="min-h-12 min-w-12 max-w-12 max-h-12"/>
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-xl">Unlimited KMs</span>
                <span className="text-sm text-[#CECECE]">Endless Km with no extra charge</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Image src="/icon-lock.png" alt="speed limit" className="min-h-12 min-w-12 max-w-12 max-h-12"/>
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-xl">Unlimited KMs</span>
                <span className="text-sm text-[#CECECE]">Endless Km with no extra charge</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 xl:pr-40 2xl:pr-60">
            <PredHeader text={"INFORMAȚIE GENERALĂ"}/>
            <H2>
              Aflați despre serviciul nostru auto
            </H2>
            <p className={`${plusJakartaSansFont.className} font-medium leading-[24px]`}>
              Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion
              consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam sit amet cursus ante
              sollicitudin velen fermen morbinetion consesua the risus consequation the porttiton.
            </p>
            <ul className="leading-[40px] font-medium ml-2">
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
          <div className="flex flex-col gap-6 mt-10">
            <PredHeader text={"FACILITĂȚI"} />
            <ul className="flex flex-wrap items-start gap-6 ml-2">
              {carDetails.facilities.map(item =>
                  <li key={item} className="flex gap-2 items-center">
                    <FaCheckCircle size={20} className="text-primary"/>
                    {item}
                  </li>
              )}
            </ul>
          </div>
          <div className="flex flex-col gap-[50px] mt-10">
            <H2>
              Vedeți și...
            </H2>
            <CarCardsList items={carCardsArr} />
          </div>
        </div>
      </div>
    </SectionWrapper>
  </>
 );
};