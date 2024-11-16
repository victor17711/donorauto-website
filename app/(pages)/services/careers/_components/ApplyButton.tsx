"use client"

import {Button, ButtonProps} from "@nextui-org/react";
import {Link} from "@nextui-org/link";
import {plusJakartaSansFont} from "@/app/lib/fonts";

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