import {carServiceLink, carWashLink} from "@/app/lib/links";

export const serviceCardsArr = [
  {
    image: "bg-[url(/insurance-background.png)]",
    title: "ASIGURARE",
    text: "AUTO",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/services/insurance",
    titleClass: "xl:text-[43px]"
  },
  {
    image: "bg-[url(/car-rent-background.png)]",
    title: "RENT",
    text: "ARENDĂ MAŞINI",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/services/rent"
  },
  {
    image: "bg-[url(/car-service-background.jpeg)]",
    title: "SERVICE",
    text: "AUTO SERVICE",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: carServiceLink
  },
  {
    image: "bg-[url(/evacuator-background.png)]",
    title: "EVACUATOR",
    text: "EVACUARE AUTO",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: "/services/car-evacuation"
  },
  {
    image: "bg-[url(/car-wash-background.jpeg)]",
    title: "SPĂLĂTORIE",
    text: "AUTO SPĂLĂTORIE",
    width: "w-[100%] lg:w-[58%]",
    href: carWashLink
  }
]