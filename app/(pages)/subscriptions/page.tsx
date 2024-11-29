import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {Image} from "@nextui-org/image";
import {Divider} from "@nextui-org/react";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import RegionsSection from "@/app/_components/RegionsSection";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData?.subscription;

const subscriptionDetails = {
  price: 2999,
  description: "Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam",
  image: "https://s3-alpha-sig.figma.com/img/2953/688e/82c8abd0dca39a154d179409d76ee6db?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=aH~0x~TqFFZ~r-kKZPDAzENe418Rkm4xaZ0~nABgl1JV1-RZ6FKuYwXW0IgMZalWWbS2DeSGgAf0FlC12H~OpWEKoy9IR9jPRqIIiTRddUmQAV~EzTVWF9R9pLev2rUIOzbdnBTrGvbG4rTadu-DlmHvHXTwzYnj5B-BfrrFDaM9tr7ApRN-vqXtboW~rj24QQxEHj0RZnfhX~j63Q-Dyx7JqFoAskSAB8vJBetyDhVaoCiUwu1OqEHwfHClq7XA32~3bGeB7n0KecR3XpMSQYUshvwNF0bMZGEN63MM4TvblLbdj~dDaKrhLyKOOICI9ixli1nxoKN-Por-nrxWYQ__"
}

const section2Cards = [
  {
    icon: "/icon-heart.svg",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus. "
  },
  {
    icon: "/icon-shield.svg",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus. "
  },
  {
    icon: "/icon-money.svg",
    title: "Lorem ipsun",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus. "
  },
]

export default async function Page() {

 return (
  <>
   <SectionWrapper>
     <HeaderWithBackground
         background="bg-[url(/insurance-background.png)]"
     >
       Abonamente
     </HeaderWithBackground>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-8">
       <Image
           className="rounded-default aspect-[14/11] object-cover"
           alt="car image"
           src={subscriptionDetails.image}
         />
       <div className="rounded-default px-9 py-7 flex flex-col justify-between gap-6 bg-[#252525] font-medium">
         <div className="flex flex-col">
           <p className="text-[40px] md:text-[60px]">
             {subscriptionDetails.price} MDL
           </p>
           <Divider className="bg-white/30"/>
           <p className="text-[28px] md:text-[36px] mt-4">
             Product description
           </p>
           <p className={`${plusJakartaSansFont.className} mt-4 text-xl leading-relaxed`}>
             {subscriptionDetails.description}
           </p>
         </div>
       </div>
     </div>
   </SectionWrapper>
    <SectionWrapper extended className="flex flex-col md:flex-row gap-[25px] justify-center mt-[90px]">
      {section2Cards.map(({icon, text, title}, index) =>
          <div key={index} className="flex flex-col items-center justify-center p-[30px] xl:p-[60px] bg-white rounded-default md:w-[32%]">
            <div
                className="flex items-center justify-center bg-primary rounded-full w-[90px] h-[90px] shadow-[4px_10px_30px] shadow-primary/50">
              <Image src={icon} alt="heart icon" radius="none" className="w-[48px] h-[48px]"/>
            </div>
            <h4 className="font-medium text-xl text-black mt-[30px]">
              {title}
            </h4>
            <p className="text-[#808080] mt-[20px] text-center leading-[26px]">
              {text}
            </p>
          </div>
      )}
    </SectionWrapper>
    <RegionsSection className="mb-28"/>
  </>
 );
};