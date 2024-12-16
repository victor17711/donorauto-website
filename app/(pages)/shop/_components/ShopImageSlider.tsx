"use client";

import React, { JSX, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@nextui-org/react';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi';
import {Image} from "@nextui-org/image";

type DivProps = JSX.IntrinsicElements["div"];
interface Props extends DivProps {
  images: string[]
}

export default function ShopImageSlider({ images, className, ...props }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const totalSlides = images.length;

  const prevSlide = () => {
    setDirection(-1);
    setTimeout(() => setCurrentIndex((prevIndex) => (prevIndex === 0 ? totalSlides - 1 : prevIndex - 1)), 0);
  };

  const nextSlide = () => {
    setDirection(1);
    setTimeout(() => setCurrentIndex((prevIndex) => (prevIndex === totalSlides - 1 ? 0 : prevIndex + 1)), 0);
  };

  const onThumbnailClick = (index: number) => () => {
    setDirection(index > currentIndex ? 1 : -1);
    setTimeout(() => setCurrentIndex(index), 0);
  };

  return (
      <div className={`relative rounded-default w-full ${className}`} {...props}>
        {/* Main Image Slide */}
        <div className="overflow-hidden relative rounded-default w-full aspect-square">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`Slide ${currentIndex}`}
                className="absolute object-cover rounded-default w-full h-full"
                custom={direction}
                initial={{ opacity: 0, x: direction === 1 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction === 1 ? -100 : 100 }}
                transition={{ duration: 0.4 }}
            />
          </AnimatePresence>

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
                    onClick={onThumbnailClick(index)}
                    className={`h-3 w-3 md:w-4 md:h-4 rounded-full transition-all ${
                        index === currentIndex ? "bg-primary" : "bg-white"
                    }`}
                />
            ))}
          </div>
        </div>

        {/* Thumbnails */}
        <div
            style={{
              gridTemplateColumns: `repeat(${totalSlides}, minmax(0, 1fr))`
            }}
            className="grid gap-1 md:gap-3 mt-4"
        >
          {images.map((img, index) => (
              <Image
                  key={index}
                  onClick={onThumbnailClick(index)}
                  src={img}
                  alt={`Thumbnail ${index}`}
                  classNames={{
                    wrapper: "cursor-pointer max-h-[120px] hover:opacity-80 aspect-[14/11] flex-1"
                  }}
                  className={`w-full h-full rounded-2xl object-cover object-center overflow-hidden border-2 ${
                      index === currentIndex ? 'border-primary' : 'border-transparent'
                  }`}
              />
          ))}
        </div>
      </div>
  );
}
