import H2 from "@/app/_components/H2";
import {JSX, ReactNode} from "react";


type DivProps = JSX.IntrinsicElements["div"];

interface Props extends DivProps {
  background: string,
  subtitle?: ReactNode
}

export default function HeaderWithBackground({children, className, background, subtitle, ...props}: Props) {

 return (
     <div className={`${background} relative bg-no-repeat bg-cover bg-center xl:bg-[center_top_-22rem] w-full text-center
          min-h-[200px] md:min-h-[260px] lg:min-h-[315px] rounded-default ${className} p-8 flex flex-col items-center justify-center`}
          {...props}
     >
       <div className="absolute top-0 left-0 inset-0 bg-black/60"></div>
       <div className="flex flex-col items-center justify-center gap-3 relative z-10 h-full">
         <H2 className="w-full lg:w-2/3">
           {children}
         </H2>
         {subtitle && subtitle}
       </div>
     </div>
 );
};