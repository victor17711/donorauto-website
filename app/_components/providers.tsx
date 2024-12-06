"use client"

import {NextUIProvider} from "@nextui-org/react";
import {PropsWithChildren} from "react";

export default function Providers({children}: PropsWithChildren) {

 return (
  <NextUIProvider className="h-full flex flex-col">
   {children}
  </NextUIProvider>
 );
};