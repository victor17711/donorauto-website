import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {Image} from "@nextui-org/image";
import SectionWrapper from "@/app/_components/SectionWrapper";
import {JSX} from "react";

const moldovaRegions = [
 [
  "Chișinău",
  "Bălți",
  "Anenii Noi",
  "Basarabeasca",
  "Briceni",
  "Cahul",
  "Cantemir",
  "Călărași"
 ],
 [
  "Căușeni",
  "Cimișlia",
  "Criuleni",
  "Dondușeni",
  "Drochia",
  "Dubăsari",
  "Edineț",
  "Fălești"
 ],
 [
  "Florești",
  "Glodeni",
  "Hîncești",
  "Ialoveni",
  "Leova",
  "Nisporeni",
  "Orhei",
  "Rezina"
 ]
];

type SectionProps = JSX.IntrinsicElements["section"];

export default function RegionsSection({className, ...props}: SectionProps) {

 return (
     <SectionWrapper
         extended
         className={`flex flex-col md:flex-row mt-[100px] md:items-center gap-4 lg:gap-10 ${className}`}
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
       <div className="flex gap-6 md:gap-12 lg:gap-20 text-base md:text-xl lg:text-[26px] leading-[30px] md:leading-[45px] mt-7">
        {moldovaRegions.map((column, index) =>
            <ul key={index}>
             {column.map(city =>
                 <li key={city} className="flex gap-2 items-center">
                  <div className="bg-[#FF0000] rounded-full h-[9px] w-[9px]"></div>
                  {city}
                 </li>
             )}
            </ul>
        )}
       </div>
      </div>
      <Image src="/moldova-map.svg" alt="Moldova map" />
     </SectionWrapper>
 );
};