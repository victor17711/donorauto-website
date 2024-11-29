"use client"

import {CarCardProps} from "@/app/types";
import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {Button} from "@nextui-org/react";
import CarCardsList from "@/app/_components/CarCardsList";
import SectionWrapper from "@/app/_components/SectionWrapper";
import {useState} from "react";
import {Link} from "@nextui-org/link";

interface Props{
  items: CarCardProps[]
}

const carTypeArr = ["All", "Popular", "Rent"] as const;

type carType = typeof carTypeArr[number];

export default function LatestCarsSection({items}: Props) {
  const [carType, setCarType] = useState<carType>("All");

 return (
     <SectionWrapper extended className="flex flex-col gap-9 mb-32">
       <div className="flex gap-5 flex-col md:flex-row justify-between items-center">
           <div className="flex flex-col gap-7">
               <PredHeader text={"Descoperă Noile Noastre"}/>
               <H2>Mașini Disponibile pentru închiriere</H2>
               <p className="text-[#808080]">
                   Închiriază mașina perfectă pentru nevoile tale! Oferim vehicule moderne, fiabile și la prețuri accesibile. Alege confortul și siguranța cu Donor Auto.
               </p>
           </div>
           <div className="flex gap-5">
               {carTypeArr.map((type) =>
                   <Button
                   key={type}
                   radius="full"
                   size="lg"
                   onClick={() => setCarType(type)}
                   className={`${carType === type ? "bg-primary text-white" : "bg-white text-primary"} text-base font-medium border-secondary border-1`}
               >
                 {type}
               </Button>
           )}
         </div>
       </div>
       <CarCardsList items={items}/>
       <Button
           radius="full"
           size="lg"
           as={Link}
           href="/services/rent"
           className={`bg-white text-secondary text-base font-medium border-secondary border-1 self-center mt-12`}
       >
         Toate Maşinile
       </Button>
     </SectionWrapper>
 );
};