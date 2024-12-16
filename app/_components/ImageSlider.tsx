"use client";

import React, {JSX, useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import { Button } from '@nextui-org/react';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi';

type DivProps = JSX.IntrinsicElements["div"];
interface Props extends DivProps {
  images: string[]
}

export default function ImageSlider({images, className, ...props}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1); // 1 for next (left to right), -1 for previous (right to left)

  const totalSlides = images.length;

  const prevSlide = () => {
    setDirection(-1);

    // Setting index later than the direction to assure the correct direction of animation
    setTimeout(() =>
            setCurrentIndex((prevIndex) => (prevIndex === 0 ? totalSlides - 1 : prevIndex - 1)),
          0);
    };

    const nextSlide = () => {
      setDirection(1);

      // Setting index later than the direction to assure the correct direction of animation
      setTimeout(() =>
          setCurrentIndex((prevIndex) => (prevIndex === totalSlides - 1 ? 0 : prevIndex + 1)),
          0);
    };

    const onDotButtonClick = (index: number) => () => {
      setDirection(index > currentIndex ? 1 : -1);

      setTimeout(() => {
        setCurrentIndex(index);
      }, 0)
    }

  return (
      <div className={`relative rounded-default w-full aspect-square ${className}`} {...props}>
        {/* Image Slide */}
        <div className="overflow-hidden relative rounded-default h-full w-full">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`Slide ${currentIndex}`}
                className={`absolute w-full h-full object-cover rounded-default m-auto"`}
                custom={direction}
                initial={{opacity: 0, x: direction === 1 ? 100 : -100}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: direction === 1 ? -100 : 100}}
                transition={{duration: 0.4}}
            />
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="absolute top-0 left-0 inset-0 flex justify-between items-center px-4">
          <Button
              isIconOnly
              size="lg"
              onClick={prevSlide}
              className="bg-black/40 hover:bg-black/60 text-white rounded-full"
          >
            <HiOutlineArrowLeft size={20} />
          </Button>
          <Button
              isIconOnly
              size="lg"
              onClick={nextSlide}
              className="bg-black/40 hover:bg-black/60 text-white rounded-full"
          >
            <HiOutlineArrowRight size={20} />
          </Button>
        </div>

        {/* Indicator Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
          {images.map((_, index) => (
              <button
                  key={index}
                  onClick={onDotButtonClick(index)}
                  className={`h-3 w-3 md:w-4 md:h-4 rounded-full transition-all ${
                      index === currentIndex ? "bg-primary" : "bg-white"
                  }`}
              />
          ))}
        </div>
      </div>
  );
};