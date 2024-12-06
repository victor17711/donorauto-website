import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import CarServiceCards from "@/app/_components/CarServiceCards";
import {serviceCardsArr} from "@/app/lib/constants";
import RegionsSection from "@/app/_components/RegionsSection";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData.regions;


export default function Page() {

  return (
      <>
        <RegionsSection />
        <SectionWrapper extended className="pt-[135px] pb-[115px] pb- flex flex-col items-center">
          <H2>
            DESCOPERĂ SERVICIILE NOASTRE
          </H2>
          <CarServiceCards items={serviceCardsArr} className="mt-[50px]" />
        </SectionWrapper>
      </>
  );
};