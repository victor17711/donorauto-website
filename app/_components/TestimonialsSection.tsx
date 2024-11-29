"use client"

import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {Button} from "@nextui-org/react";
import {HiOutlineArrowLeft, HiOutlineArrowRight} from "react-icons/hi";
import TestimonialsSlider from "@/app/_components/TestimonialsSlider";
import SectionWrapper from "@/app/_components/SectionWrapper";
import {Review} from "@/app/types";
import {useState} from "react";

interface Props{
  reviews: Review[]
}

export default function TestimonialsSection({reviews}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalSlides = reviews.length;

  // Function to go to the previous slide
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? totalSlides - 1 : prevIndex - 1));
  };

  // Function to go to the next slide
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === totalSlides - 1 ? 0 : prevIndex + 1));
  };


  return (
     <SectionWrapper extended className="pt-32 pb-16 flex flex-col md:flex-row gap-7 md:gap-20">
       <div className="flex flex-col gap-7 md:min-w-[40%]">
         <PredHeader text={"TESTIMONIALE"} />
         <H2>
           Ce Spun Clienții Noștri!
         </H2>
         <p>
           Descoperă experiențele clienților noștri mulțumiți de serviciile Donor Auto. Siguranță, profesionalism și satisfacție garantată!
         </p>
         <div className="flex gap-12 self-center md:self-start">
           <Button
               isIconOnly
               radius="full"
               size="lg"
               onClick={handlePrev}
               className="bg-white text-primary text-base font-semibold border-secondary border-1"
           >
             <HiOutlineArrowLeft size={20}/>
           </Button>
           <Button
               isIconOnly
               radius="full"
               size="lg"
               onClick={handleNext}
               className="bg-white text-primary text-base font-semibold border-secondary border-1"
           >
             <HiOutlineArrowRight size={20}/>
           </Button>
         </div>
       </div>
       <TestimonialsSlider items={reviews} currentIndex={currentIndex}/>
     </SectionWrapper>
 );
};