import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {BlogDetails} from "@/app/types";
import {nanoid} from "nanoid";
import {FiCalendar} from "react-icons/fi";
import {formatDate} from "@/app/lib/utils/formatDate";
import {Image} from "@nextui-org/image";
import {Plus_Jakarta_Sans} from "next/font/google";
import {Button, Divider} from "@nextui-org/react";
import {Link} from "@nextui-org/link";
import {FaFacebookF, FaLinkedinIn, FaWhatsapp} from "react-icons/fa";
import BlogCardsList from "@/app/(pages)/blog/_components/BlogCardsList";
import {blogsArr} from "@/app/lib/constants";


interface Props{
  params: {id: string}
}

const blogDetails: BlogDetails = {
  id: nanoid(),
  title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
  image: "https://s3-alpha-sig.figma.com/img/3ca8/a21f/eaff6e90f644115feaf0bc9d0dfe05ae?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=OwM0IN8XMk0L4qFosPYn-~L8gTaP6axvSUNrD0d~m8ryraaVfxwz~sYCki~JJUWkWZ3KeXm-qwwhW~GOaQikta9AvX077ukshUd70mcMzZIaSurNuV-jNSsGjEIkTv0CMD9BwnCfpfn3t9KVEZJbO3xve0u2fo5TzK1ujCLQRI3o8zuPYn1NKgj7bC3zHXwF6wJuywTY5bvK2O-LeRkZZSkLSIHFSu0~lMMrRp6NZFmoMs9THq3QmqNlD76eYC8DjZEoDrsbN2nqe~XjRlydxB7fleX69OkgU9FpyLtL85M2KDnm3BJ1zUdIIME1nY4OS-YgkSC8wDLe46UN4BWuqQ__",
  content: "Lorem pretium fermentum quam, sit amet cursus ante sollicitudin velen morbi consesua the miss sustion consation porttitor orci sit amet iaculis nisan. Lorem pretium fermentum quam sit amet cursus ante sollicitudin velen fermen morbinetion consesua the risus consequation the porttiton.",
  createdAt: new Date(),
  tags: ["Cars", "Rent", "Buy", "Engine"]
}

const plusJakartaSansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500']
})

export default async function Page({}: Props) {

 return (
     <>
       <SectionWrapper>
         <HeaderWithBackground
             background="bg-[url(/insurance-background.png)]"
             subtitle={
               <span className="flex gap-2 text-base text-white font-medium">
                <FiCalendar size={20} className="text-primary"/>
                {formatDate(blogDetails.createdAt)}
               </span>
             }
         >
           {blogDetails.title}
         </HeaderWithBackground>
       </SectionWrapper>
       <SectionWrapper extended
                       className={`${plusJakartaSansFont.className} mt-[60px] flex flex-col gap-8 text-xl font-medium leading-relaxed`}>
         <Image
             src={blogDetails.image}
             alt={blogDetails.title}
             className="w-full aspect-[3/1] object-cover rounded-default"
         />
         <p>
           {blogDetails.content}
         </p>
         <div
             className="flex flex-col md:flex-row md:items-center gap-4 rounded-default py-6 px-10 bg-[#252525] text-[22px]">
           <Image src="/quotes-icon-1.svg" alt="quotes" className="min-h-12 min-w-12 max-h-20 max-w-20"/>
           {blogDetails.content}
         </div>
         <p>
           {blogDetails.content}
         </p>
         <Divider className="h-[1.5px] my-2"/>
         <div className="flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center justify-center gap-4 text-[36px] flex-wrap">
            Tags:
             {blogDetails.tags.map(tag =>
              <Button
                key={tag}
                radius="full"
                as={Link}
                href="#"
                className="bg-primary px-6 md:px-12 text-[26px]"
              >
                {tag}
              </Button>
             )}
           </div>
           <div className="flex gap-4">
             <Button
                 isIconOnly
                 as={Link}
                 size="lg"
                 href="#"
                 radius="full"
                 className="bg-primary text-white"
               >
               <FaFacebookF size={22}/>
             </Button>
             <Button
                 isIconOnly
                 as={Link}
                 size="lg"
                 href="#"
                 radius="full"
                 className="bg-primary text-white"
             >
               <FaWhatsapp size={22}/>
             </Button>
             <Button
                 isIconOnly
                 as={Link}
                 size="lg"
                 href="#"
                 radius="full"
                 className="bg-primary text-white"
             >
               <FaLinkedinIn size={22}/>
             </Button>
           </div>
         </div>
       </SectionWrapper>
       <SectionWrapper className={`${plusJakartaSansFont.className} mt-36 mb-10`}>
         <h3 className="font-medium text-[36px] md:ml-4 xl:ml-8 2xl:ml-14">
           Vedeți și...
         </h3>
         <BlogCardsList items={blogsArr} className="mt-7" />
       </SectionWrapper>
     </>
 );
};