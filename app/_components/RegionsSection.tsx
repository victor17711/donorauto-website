import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {Image} from "@nextui-org/image";
import SectionWrapper from "@/app/_components/SectionWrapper";
import {JSX} from "react";

const citiesArr1 = ["Chişinău", "Bălți", "Florești", "Fălești", "Comrat", "Briceni"];
const citiesArr2 = ["Edineț", "Soroca", "Cahul", "Orhei", "Călărași", "Anenii Noi"];

type SectionProps = JSX.IntrinsicElements["section"];

export default function RegionsSection({className, ...props}: SectionProps) {

 return (
     <SectionWrapper
         extended
         className={`flex flex-col md:flex-row mt-[100px] md:items-center gap-10 ${className}`}
         {...props}
     >
      <div className="flex flex-col w-full md:w-[45%]">
       <PredHeader text={"LOREM IPSUN"}/>
       <H2 className="mt-5">
        ACTIVĂM ÎN TOATĂ ȚARA
       </H2>
       <p className="mt-10 leading-[26px]">
        Atunci cand ai probleme cu masina în Regiuni - fie ca este o defectiune, fie ca este un accident rutier, timpul este esential. Stim ca ai nevoie de o solutie prompta si eficienta, din partea unui specialist. Donorauto.md este disponibil la orice ora, in orice zi a saptamanii – exact atunci cand ai tu nevoie de el.
       </p>
       <div className="flex gap-20 text-[26px] leading-[45px] mt-7">
        <ul>
         {citiesArr1.map(city =>
             <li key={city} className="flex gap-2 items-center">
              <div className="bg-[#FF0000] rounded-full h-[9px] w-[9px]"></div>
              {city}
             </li>
         )}
        </ul>
        <ul>
         {citiesArr2.map(city =>
             <li key={city} className="flex gap-2 items-center">
              <div className="bg-[#FF0000] rounded-full h-[9px] w-[9px]"></div>
              {city}
             </li>
         )}
        </ul>
       </div>
      </div>
      <Image src="/moldova-map.svg" alt="Moldova map" />
     </SectionWrapper>
 );
};