import React from 'react';
import { AnimatePresence } from 'framer-motion';
import {Review} from "@/app/types";
import TestimonialsSliderItem from "@/app/_components/TestimonialsSliderItem";
import Ellipse from "@/app/_components/Ellipse";

interface Props extends React.PropsWithChildren {
  items: Review[],
  currentIndex: number
}

const TestimonialsSlider = ({items, currentIndex}: Props) => {

  return (
    <div className="flex items-center gap-5 relative">
      <div className="flex relative z-10">
        <AnimatePresence>
          {items.map((item, index) => {
            return (
                index === currentIndex && (
                    <TestimonialsSliderItem key={index} review={item}/>
                )
            );
          })}
        </AnimatePresence>
      </div>
      <div className="flex flex-col gap-2">
        {Array.from({length: items.length}).map((_, index) =>
            <div key={index} className={`w-1 h-9 rounded ${index === currentIndex ? "bg-[#AAAAAA]" : "bg-[#808080]"}`}></div>
        )}
      </div>
      <Ellipse className="top-[-25px] left-[-25px]" size={60} rotate={30} transparent/>
    </div>
  );
};

export default TestimonialsSlider;
