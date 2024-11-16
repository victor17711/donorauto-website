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
    "https://s3-alpha-sig.figma.com/img/0ee1/d96d/d2ea1ef9203a454c01d624900c3ef713?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=mJKAS5DA9~R8G8b666DRJJNiU1apihr2azHcVTdTRUtcI6lypNy5F8EORDrk6hLxMmUDDLP9HLWcaY6eg1M0WWZ1m4ADa7gcp53~FnZPMPoXMSiXZipmCRBqDVQexbIOPwAIotgy3Rd-RsqJLVcKwSWExgC5cepcZ~4LeiO1-9UooL1JV1CGDQw9kZkyIdNcyFOxmFhwSfW1T8Vn~N45-XdkjMBbZbOKNEHRQQQW0t-BplsRvyPlA~-2j3TQHmBR3-APSliTe9TI5FVx6H-igMvpjOYf2iIVwbS~5kyOuYyV3RLsfoQOnsecPLLYi~xGkRYP0bfMCSE7eORZIVt43A__",
    "https://s3-alpha-sig.figma.com/img/2953/688e/82c8abd0dca39a154d179409d76ee6db?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=aH~0x~TqFFZ~r-kKZPDAzENe418Rkm4xaZ0~nABgl1JV1-RZ6FKuYwXW0IgMZalWWbS2DeSGgAf0FlC12H~OpWEKoy9IR9jPRqIIiTRddUmQAV~EzTVWF9R9pLev2rUIOzbdnBTrGvbG4rTadu-DlmHvHXTwzYnj5B-BfrrFDaM9tr7ApRN-vqXtboW~rj24QQxEHj0RZnfhX~j63Q-Dyx7JqFoAskSAB8vJBetyDhVaoCiUwu1OqEHwfHClq7XA32~3bGeB7n0KecR3XpMSQYUshvwNF0bMZGEN63MM4TvblLbdj~dDaKrhLyKOOICI9ixli1nxoKN-Por-nrxWYQ__",
    "https://s3-alpha-sig.figma.com/img/3ca8/a21f/eaff6e90f644115feaf0bc9d0dfe05ae?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=OwM0IN8XMk0L4qFosPYn-~L8gTaP6axvSUNrD0d~m8ryraaVfxwz~sYCki~JJUWkWZ3KeXm-qwwhW~GOaQikta9AvX077ukshUd70mcMzZIaSurNuV-jNSsGjEIkTv0CMD9BwnCfpfn3t9KVEZJbO3xve0u2fo5TzK1ujCLQRI3o8zuPYn1NKgj7bC3zHXwF6wJuywTY5bvK2O-LeRkZZSkLSIHFSu0~lMMrRp6NZFmoMs9THq3QmqNlD76eYC8DjZEoDrsbN2nqe~XjRlydxB7fleX69OkgU9FpyLtL85M2KDnm3BJ1zUdIIME1nY4OS-YgkSC8wDLe46UN4BWuqQ__",
    "https://s3-alpha-sig.figma.com/img/b19d/7cbc/f70b922666e1112b4be2e48daefbad56?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=YMI8c25c-O4aqmRSiUtTQo7xwn5gPgQBiXDWCzxZzkaTfs92BYA9Xs2vsc~rnmvFAJn2KxYM5rJHZAcB3svkcXCj7L3Aibi~9CX3nTfzRZDv-AJanVZg0MFfHFQjyuFvfTkgrHiXUgkBvp0NUPwz2uh2ThbgjU5dku2S1vm3DuC0MkUoq0VDxIsF38ch2OIaY~sMWuPpoTtj6mG0rZO4vhTmuUMaL6L3rVUSsGigXzYvtPi6dnaBOZmIplEmM04HhK1Md25qFgALdva8odn83USN4SiJtOh8g2LZ3Xuy0v2LdDumi2OgicSFO-3yiASfLOuR~vKa7CE~GQkoUYoM8g__",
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