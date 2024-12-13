import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {Image} from "@nextui-org/image";
import SectionWrapper from "@/app/_components/SectionWrapper";
import {JSX} from "react";
import {get} from "@/app/lib/utils/request";
import Link from "next/link";
import {Location} from "@/app/types/location";

type SectionProps = JSX.IntrinsicElements["section"];

export default async function RegionsSection({className, ...props}: SectionProps) {
    const response = await get('/locations');
    const regions = [];
    if (response.success) {
        const locations = Object.values(response.data?.locations) as Location[];
        for (let i = 0; i < locations.length; i += 8) {
            regions.push(locations.slice(i, i + 8));
        }
    }

    return (
        <SectionWrapper
            extended
            className={`flex flex-col md:flex-row mt-[100px] md:items-center gap-4 lg:gap-10 ${className}`}
            {...props}
        >
            <div className="flex flex-col w-full md:w-[45%]">
                <PredHeader text={"REGIUNI"}/>
                <H2 className="mt-5">
                    ACTIVĂM ÎN TOATĂ ȚARA
                </H2>
                <p className="mt-10 leading-[26px]">
                    Atunci cand ai probleme cu masina în Regiuni - fie ca este o defectiune, fie ca este un accident
                    rutier, timpul este esential. Stim ca ai nevoie de o solutie prompta si eficienta, din partea unui
                    specialist. Donorauto.md este disponibil la orice ora, in orice zi a saptamanii – exact atunci cand
                    ai tu nevoie de el.
                </p>
                <div
                    className="flex gap-4 sm:gap-12 lg:gap-20 text-sm sm:text-base md:text-xl lg:text-[26px] leading-[30px] md:leading-[45px] mt-7">
                    {regions.map((column, index) =>
                        <ul key={index}>
                            {column.map((city: Location) =>
                                <li key={city.id}>
                                    <Link href={`/services/car-evacuation/${city.slug}`} className="flex gap-2 items-center">
                                        <div className="bg-[#FF0000] rounded-full h-2 w-2 sm:h-[9px] sm:w-[9px]"></div>
                                        {city.title}
                                    </Link>
                                </li>
                            )}
                        </ul>
                    )}
                </div>
            </div>
            <Image src="/moldova-map.svg" alt="Moldova map"/>
        </SectionWrapper>
    );
};
