import {JSX} from "react";
import Ellipse from "@/app/_components/Ellipse";

const servicesMap = [
  {
    image: "bg-[url(/insurance-background.png)]",
    title: "ASIGURARE",
    text: "AUTO",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/insurance"
  },
  {
    image: "bg-[url(/car-rent-background.png)]",
    title: "RENT",
    text: "ARENDĂ MAŞINI",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/rent"
  },
  {
    image: "bg-[url(/car-service-background.jpeg)]",
    title: "SERVICE",
    text: "AUTO SERVICE",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: "/service"
  },
  {
    image: "bg-[url(/evacuator-background.png)]",
    title: "EVACUATOR",
    text: "EVACUARE AUTO",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: "/evacuator"
  },
  {
    image: "bg-[url(/car-wash-background.jpeg)]",
    title: "SPĂLĂTORIE",
    text: "AUTO SPĂLĂTORIE",
    width: "w-[100%] lg:w-[58%]",
    href: "/car-wash"
  }
]

type Props = JSX.IntrinsicElements["div"];

export default function CarServiceCards({className}: Props) {

  return (
      <div className={`flex flex-wrap relative gap-x-[4%] gap-y-[15px] md:gap-y-[30px] lg:gap-y-[50px] justify-between cursor-pointer ${className}`}>
        {servicesMap.map((item, index) =>
            <a
                key={index}
               href={item.href}
               className={`flex flex-col justify-end px-4 py-7 gap-3 relative rounded-default ${item.image} ${item.width} bg-center h-[320px] bg-cover duration-200 transition-opacity hover:opacity-85`}
            >
              <p className={`relative z-10 text-4xl ${index === 0 ? "xl:text-[43px]" : "xl:text-[57px]"} font-semibold opacity-60`}>
                {item.title}
              </p>
              <p className="relative z-10 text-lg lg:text-xl font-medium">
                {item.text}
              </p>
              <div className="absolute top-0 left-0 w-full h-full bg-cover bg-gradient-to-t from-black to-black/0 opacity-60"></div>
            </a>
        )}
        <Ellipse className="bottom-[-60px] right-[-60px] overflow-hidden" size={100} rotate={30} transparent/>
      </div>
  );
};