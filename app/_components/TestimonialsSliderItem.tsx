import {Image} from "@nextui-org/image";
import {Avatar} from "@nextui-org/react";
import StarsReview from "@/app/_components/StarsReview";
import {motion, usePresence} from "framer-motion";
import React from "react";
import {Review} from "@/app/types";

interface Props{
 review: Review
}

export default function TestimonialsSliderItem({review}: Props) {
 const [isPresent] = usePresence()

 return (
     <motion.div
         initial={{opacity: 0, x: 100}}
         animate={{opacity: 1, x: 0}}
         exit={{opacity: 0, x: -100}}
         transition={{duration: 0.5}}
         className={`${isPresent ? "static" : "absolute"}`}
     >
      <div className="bg-white p-8 text-black md:12 lg:p-16 rounded-default flex flex-col">
       <Image radius="none" src="/quotes-icon.svg" alt="quotes" width={60}/>
       <p className="mt-2 border-b-1 border-[#D4D4D4] p-2">
        {review.textContent}
       </p>
       <div className="flex justify-between mt-5 items-center">
        <div className="flex gap-4 items-center">
         <Avatar showFallback src={review.avatar} alt={review.author}/>
         <p>{review.author}</p>
        </div>
        <StarsReview rating={review.rating}/>
       </div>
      </div>
     </motion.div>
 );
};