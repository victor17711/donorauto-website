import {Image} from "@nextui-org/image";
import {Avatar, AvatarGroup, Button} from "@nextui-org/react";
import HomeCard from "@/app/_components/HomeCard";
import PredHeader from "@/app/_components/PredHeader";
import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {CarCardType, Review} from "@/app/types";
import TestimonialsSection from "@/app/_components/TestimonialsSection";
import LatestCarsSection from "@/app/_components/LatestCarsSection";
import Ellipse from "@/app/_components/Ellipse";

const carCardsMap: CarCardType[] = [
  {
    id: "ughudha134",
    image: "https://s3-alpha-sig.figma.com/img/40fd/e850/3f04f4649de07ca9c0b9bb4c46dcec36?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=I7PEJiHE3S4tFOePsVhyF0ajKXlSKW-7gPXOG21Zu3LX1gjoa5KxEsZl1WxvBKT~fNRj8KHJSt6fZ1g-vOllTFmyA93ei-0d3vmRHiVzWfbc8eJ0~nJUPHn164F1msZ725QrR1A2cu~TI~ybxTuTYmDJvSBxZ4-VK1ZnW-b4oWr1HSHatlGv2k6nvRi7W5FdT-ejjF~tneClJqwMDjm6sKn3-JgctwiKtGjUPEUsL7YmAMPtMTg851oz~R50hnEwFXITKmHkULiSyKBCiGlaF68l-ByjF2Qqu~LypAtUoUwwOE8c4CIExmF-UmmHgR46b32YYR-AITCUGUMgk3SoUw__",
    price: "$25,000",
    year: 2022,
    brand: "Toyota",
    model: "Corolla",
    fuelCapacity: 60,
    transmission: "Automatic",
    seats: 5,
    tag: "popular",
  },
  {
    id: "duhf7wv",
    image: "https://s3-alpha-sig.figma.com/img/d9aa/5126/5da1a270f99f8a60f482efeac99bd783?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=hrmT1UlM7cwrdZszr1hD6N-CSy1fJPeBWEuEl8CTGDeBf~CO-1gLN2DKpUBEStJ1emuv78HzOFfBsQHGgxXg-kAf5RoefNMIuxMUv~HhTbd-kHz2PY9~FVx48n0loHqMRWx~BVuzkmpppMTSKtpyFgSytxfsB2G3PR6JoeEKw~XOnhyZGWPAElHMHsQd~t-HqxpiHxPRWuMw-dk0dqxogpJ3q8BCx24kpm7dvj5yrWPfXVuDbo1WXVtAQFU1M1zW86Xqn1xeeavm8Jo804fEP-oMxx2eyRQE5Xqi5D8~NnCMdiKFfg0WvjZ4n9Kct4aiLaLVUnAhtQTRvZZxjgMcFw__",
    price: "$45,000",
    year: 2023,
    brand: "Ford",
    model: "Mustang",
    fuelCapacity: 16,
    transmission: "Manual",
    seats: 4,
    tag: "newCars",
  },
  {
    id: "asdf99",
    image: "https://s3-alpha-sig.figma.com/img/4674/a6d6/14e9bda172f024f69d80421d0ed74ab8?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=DS8duKWX9GD6aHFQOkRYriw0ZRW6AcEHG-~PPHznBjwsLsBMIvFyfkqAA2bSDfOPU-1MS5dgrSxTaoIEwjR8HljAY7niF1~a6ghF-tiyOrIx31yUOOd5bn0SMaFP5qIakkyar4GRU8V4BHXyxK2H~I2qywjLgr5UqKWn7h9ziGXM605HVNs5CCZFLvikljUtDuhqS-gQhu48TvnP~nJtGkFt1d1bi4U7-6YAqcqt14tRTbNBkO2tv-nXWT~n~bGOCO0n2g9Oy-rwYqbN7eluYvT5g-KQ9~W32HVmiL2aYFnSZ1UUKFrkDR1-dAcw50~f854rwXiAvapdUHRi0lXvFA__",
    price: "$15,000",
    year: 2019,
    brand: "Honda",
    model: "Civic",
    fuelCapacity: 12,
    transmission: "Automatic",
    seats: 5,
    tag: "discount",
  },
  {
    id: "jdsf0fdl",
    image: "https://s3-alpha-sig.figma.com/img/8084/e987/6cfa3a24a2fd0873a8d0e690ed8bffc8?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=eB5w5JYw-aInEDldqdldI-s2G1QT8ASpwwB59foR819uIr-26-aaj~WCwi93cPO2rmQpfl19IWPIlbhB3T6S2k7ySpTTYyTLMIIHFfDqzl5EecMx~xXGABR3kHJ5m7UsCf~FSBvW8~-mlf65Zda3a-Nb8RB5q8MDIr7XirtmVaRKhGmflNQtvigGPr8qSQcjXIWhcVzvGeogtRvDYovtOD8Lob8~wLQyV4gFGkoANm1OQT1Sc6tLNourI9SZNYLtIa0acYjIUp~QkykRyJxvfhL2sH-fRg0C~PMgpV8LwwZfABDbgUl48fxcIv3Z9CkOKwqFmMBZ1zpkUrPflDUKOg__",
    price: "$60,000",
    year: 2023,
    brand: "Tesla",
    model: "Model S",
    fuelCapacity: 100,
    transmission: "Automatic",
    seats: 5,
    tag: "newCars",
  },
  {
    id: "sdla90ad",
    image: "https://s3-alpha-sig.figma.com/img/40fd/e850/3f04f4649de07ca9c0b9bb4c46dcec36?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=I7PEJiHE3S4tFOePsVhyF0ajKXlSKW-7gPXOG21Zu3LX1gjoa5KxEsZl1WxvBKT~fNRj8KHJSt6fZ1g-vOllTFmyA93ei-0d3vmRHiVzWfbc8eJ0~nJUPHn164F1msZ725QrR1A2cu~TI~ybxTuTYmDJvSBxZ4-VK1ZnW-b4oWr1HSHatlGv2k6nvRi7W5FdT-ejjF~tneClJqwMDjm6sKn3-JgctwiKtGjUPEUsL7YmAMPtMTg851oz~R50hnEwFXITKmHkULiSyKBCiGlaF68l-ByjF2Qqu~LypAtUoUwwOE8c4CIExmF-UmmHgR46b32YYR-AITCUGUMgk3SoUw__",
    price: "$35,000",
    year: 2021,
    brand: "BMW",
    model: "X3",
    fuelCapacity: 17,
    transmission: "Automatic",
    seats: 5,
    tag: "popular",
  },
  {
    id: "idsfj08",
    image: "https://s3-alpha-sig.figma.com/img/4674/a6d6/14e9bda172f024f69d80421d0ed74ab8?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=DS8duKWX9GD6aHFQOkRYriw0ZRW6AcEHG-~PPHznBjwsLsBMIvFyfkqAA2bSDfOPU-1MS5dgrSxTaoIEwjR8HljAY7niF1~a6ghF-tiyOrIx31yUOOd5bn0SMaFP5qIakkyar4GRU8V4BHXyxK2H~I2qywjLgr5UqKWn7h9ziGXM605HVNs5CCZFLvikljUtDuhqS-gQhu48TvnP~nJtGkFt1d1bi4U7-6YAqcqt14tRTbNBkO2tv-nXWT~n~bGOCO0n2g9Oy-rwYqbN7eluYvT5g-KQ9~W32HVmiL2aYFnSZ1UUKFrkDR1-dAcw50~f854rwXiAvapdUHRi0lXvFA__",
    price: "$20,000",
    year: 2020,
    brand: "Chevrolet",
    model: "Malibu",
    fuelCapacity: 15,
    transmission: "Automatic",
    seats: 5,
    tag: "discount",
  },
  {
    id: "ofasd09",
    image: "https://s3-alpha-sig.figma.com/img/d9aa/5126/5da1a270f99f8a60f482efeac99bd783?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=hrmT1UlM7cwrdZszr1hD6N-CSy1fJPeBWEuEl8CTGDeBf~CO-1gLN2DKpUBEStJ1emuv78HzOFfBsQHGgxXg-kAf5RoefNMIuxMUv~HhTbd-kHz2PY9~FVx48n0loHqMRWx~BVuzkmpppMTSKtpyFgSytxfsB2G3PR6JoeEKw~XOnhyZGWPAElHMHsQd~t-HqxpiHxPRWuMw-dk0dqxogpJ3q8BCx24kpm7dvj5yrWPfXVuDbo1WXVtAQFU1M1zW86Xqn1xeeavm8Jo804fEP-oMxx2eyRQE5Xqi5D8~NnCMdiKFfg0WvjZ4n9Kct4aiLaLVUnAhtQTRvZZxjgMcFw__",
    price: "$55,000",
    year: 2023,
    brand: "Audi",
    model: "Q5",
    fuelCapacity: 18,
    transmission: "Automatic",
    seats: 5,
    tag: "newCars",
  },
];

const servicesArr = [
  {
    image: "/tow-truck.svg",
    imageAlt: "tow truck",
    text: "Easy way to rent a car at a low price",
    buttonText: "Evacuator"
  },
  {
    image: "/tow-truckd.svg",
    imageAlt: "tow truckd",
    text: "Easy way to rent a car at a low price",
    buttonText: "Detalii"
  },
  {
    image: "/key.svg",
    imageAlt: "key",
    text: "Easy way to rent a car at a low price",
    buttonText: "Arendează maşina",
    extended: true
  },
  {
    image: "/service.svg",
    imageAlt: "service",
    text: "Easy way to rent a car at a low price",
    buttonText: "Detalii",
    extended: true
  },
  {
    image: "/tow-truck.svg",
    imageAlt: "tow truck",
    text: "Easy way to rent a car at a low price",
    buttonText: "Rental Car"
  },
  {
    image: "/tow-truckd.svg",
    imageAlt: "tow truckd",
    text: "Easy way to rent a car at a low price",
    buttonText: "Rental Car"
  },
]

const insuranceCards = [
  {
    image: "/icon-search.svg",
    imageAlt: "search",
    imgBackgroundColor: "bg-[#EE4343]",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus."
  },
  {
    image: "/tow-truckd.svg",
    imageAlt: "tow truckd",
    imgBackgroundColor: "bg-[#EE4343]",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus."
  },
  {
    image: "/service.svg",
    imageAlt: "service",
    imgBackgroundColor: "bg-[#4361EE]",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus."
  },
]

const reviewsMap: Review[] = [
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

export default function Page() {

  return (
      <div className="mt-5 bg-black">
        {/*--------Section 1----------*/}
        <SectionWrapper className={"flex flex-wrap gap-6 bg-black pt-14"}>
          {servicesArr.map(({image, imageAlt, text, buttonText, extended}, index) =>
            <HomeCard key={index} image={image} imageAlt={imageAlt} text={text} buttonText={buttonText} extended={extended}/>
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
        <SectionWrapper extended className="flex-col flex md:flex-row gap-9 mt-56 mb-44 items-center md:items-end">
          <div className="flex flex-col gap-4 w-full md:max-w-[47%]">
            <PredHeader text={"CINE NOI SUNTEM?"} />
            <H2>
              Lorem ipsm dolor sit amet, consectetur
            </H2>
            <p className="leading-loose">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
            </p>
            <div className="bg-white p-7 pr-14 rounded-[30px] items-center flex gap-6 mt-5 md:w-[80%]">
              <Image src="/icon-smart-home.svg" className="min-w-10 min-h-10" alt="smart home"/>
              <div className="text-white flex flex-col gap-2">
                <h3 className="text-lg font-medium text-[#EE4343]">Lorem ipsum dolor</h3>
                <p className="text-[#808080]">
                  Nullam a lacinia ipsum, nec dignissim purus. Nulla
                </p>
              </div>
            </div>
            <div className="bg-white p-7 pr-14 rounded-[30px] items-center flex gap-6 mt-5 md:w-[80%]">
              <Image src="/icon-user-octagon.svg" className="min-w-10 min-h-10" alt="smart home"/>
              <div className="text-white flex flex-col gap-2">
                <h3 className="text-lg font-medium text-[#EE4343]">Lorem ipsum dolor</h3>
                <p className="text-[#808080]">
                  Nullam a lacinia ipsum, nec dignissim purus. Nulla
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-5">
            <Image src="/section-2-img-1.jpeg" className="object-cover rounded-[30px]" width={280} height={500} alt="Polishing car"/>
            <div className="flex flex-col gap-5 md:translate-y-[-67px]">
              <Image src="/section-2-img-2.png" className="object-cover rounded-[30px]" width={277} height={280} alt="Insurance car"/>
              <Image src="/section-2-img-3.png" className="object-cover rounded-[30px]" width={277} height={180} alt="Rent car"/>
            </div>
          </div>
          <Ellipse className="top-[10px] right-[16%]" size={60} rotate={120} />
          <Ellipse className="top-[80%] right-[16%]" size={60} rotate={120} transparent/>
        </SectionWrapper>
        {/*----------Section 3-----------*/}
        <LatestCarsSection items={carCardsMap}/>
        {/*----------Section 4-----------*/}
        <SectionWrapper extended className="flex items-center text-center flex-col gap-10 bg-[#410000] pt-24 pb-14 bg-[url('/circles-background.svg')] bg-no-repeat bg-center">
          <p className="text-lg font-medium tracking-widest">
            ASIGURARE
          </p>
          <H2>
            Donec porttitor euismod dignissim
          </H2>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 lg:gap-12">
            {insuranceCards.map(({image, imageAlt, imgBackgroundColor, title, text}) =>
                <div key={title} className="bg-white p-8 md:12 lg:p-16 rounded-[30px] items-center text-center flex flex-col gap-6">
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
          <Button
              radius="full"
              size="lg"
              className="bg-white text-primary text-base font-semibold border-secondary border-1"
          >
            Detalii
          </Button>
        </SectionWrapper>
        {/*----------Section 5-----------*/}
        <TestimonialsSection reviews={reviewsMap}/>

        {/*<Ellipse className="top-[867px] left-[43px]" size={100} rotate={30} transparent/>*/}
      </div>
  );
};