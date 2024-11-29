import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import ShopFilters from "@/app/(pages)/shop/_components/ShopFilters";
import ShopCardsList from "@/app/(pages)/shop/_components/ShopCardsList";
import {shopCardsArr} from "@/app/lib/constants";
import {nanoid} from "nanoid";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData?.shop;

const shopCardsFill = Array(4)
    .fill(shopCardsArr)
    .flat()
    .map(item => ({...item, id: nanoid()}));

export default async function Page() {

 return (
  <SectionWrapper className="mt-10 mb-20">
    <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
      Magazin
    </HeaderWithBackground>
    <div className="flex flex-col md:flex-row gap-10 md:gap-[3%] mt-10 items-start">
      <ShopFilters className="w-full md:w-[35%] md:sticky md:top-24" />
      <ShopCardsList
          items={shopCardsFill}
          className="w-full"
      />
    </div>
  </SectionWrapper>
 );
};