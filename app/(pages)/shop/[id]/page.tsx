import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {ShopDetailsProps} from "@/app/types";
import {nanoid} from "nanoid";
import ShopImageSlider from "@/app/(pages)/shop/_components/ShopImageSlider";
import {Divider} from "@nextui-org/react";
import ShopAddToCart from "@/app/(pages)/shop/_components/ShopAddToCart";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import ShopCardsList from "@/app/(pages)/shop/_components/ShopCardsList";
import {shopCardsArr} from "@/app/lib/constants";

interface Props{
  params: {id: string}
}

const shopDetails: ShopDetailsProps = {
  id: nanoid(),
  title: "Lorem ipsum dolor sit",
  category: "Category",
  price: 2999,
  images: [
      '/woman-in-a-car-1.jpg',
      '/woman-in-a-car-2.jpg',
      '/insurance-background.png',
      '/car-image.jpeg',
      '/car-evacuation.png'
],
  description: 'Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam',
  shippingAndDelivery: "Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam sit amet cursus ante sollicitudin velen fermen morbinetion consesua the risus consequation the porttiton."
}

const shopCardsFill = Array(2)
    .fill(shopCardsArr)
    .flat()
    .map(item => ({...item, id: nanoid()}));

export default async function Page({params: {id}}: Props) {

 return (
     <>
       <SectionWrapper className="mt-10 flex flex-col gap-10">
         <HeaderWithBackground
           background="bg-[url(/insurance-background.png)]"
           subtitle={<p className="text-[36px]">{shopDetails.category}</p>}
         >
           {shopDetails.title}
         </HeaderWithBackground>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
           <ShopImageSlider images={shopDetails.images} />
           <div className="rounded-default px-9 py-7 flex flex-col justify-between gap-6 bg-[#252525] font-medium">
             <div className="flex flex-col">
               <p className="text-[40px] md:text-[60px]">
                 {shopDetails.price} MDL
               </p>
               <Divider className="bg-white/30"/>
               <p className="text-[28px] md:text-[36px] mt-4">
                 Product description
               </p>
               <p className={`${plusJakartaSansFont.className} mt-4 text-xl leading-relaxed`}>
                 {shopDetails.description}
               </p>
             </div>
             <ShopAddToCart id={id}/>
           </div>
         </div>
        <div className="rounded-default px-9 py-7 flex flex-col bg-[#252525] gap-4 font-medium">
          <h3 className="text-[36px]">
            Shipping & Delivery
          </h3>
          <p className={`${plusJakartaSansFont.className} text-[22px] lg:pr-40`}>
            {shopDetails.shippingAndDelivery}
          </p>
        </div>
       </SectionWrapper>
       <SectionWrapper className="mt-10 mb-16">
         <p className="text-[36px] font-medium">
           Related products
         </p>
         <ShopCardsList
             className="mt-4"
             items={shopCardsFill}
             isHorizontal
         />
       </SectionWrapper>
     </>
 );
};