"use client"

import {Button, ButtonProps} from "@nextui-org/react";
import {Plus_Jakarta_Sans} from "next/font/google";
import {Link} from "@nextui-org/link";

const plusJakartaSansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500']
})

export default function ApplyButton({children, ...props}: ButtonProps) {

 return (
  <Button
      radius="full"
      variant="bordered"
      as={Link}
      size="lg"
      className={`${plusJakartaSansFont.className} text-white border-white px-10 text-xl`}
      {...props}
  >
    {children}
  </Button>
 );
};