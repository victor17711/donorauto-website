import H2 from "@/app/_components/H2";
import {JSX} from "react";


type DivProps = JSX.IntrinsicElements["div"];

interface Props extends DivProps {
  background: string
}

export default function HeaderWithBackground({children, background, ...props}: Props) {

 return (
     <div className={`${background} bg-no-repeat bg-cover bg-center xl:bg-[center_top_-22rem]  w-full h-[200px] md:h-[260px] lg:h-[315px] rounded-default `} {...props}>
       <div className="flex items-center justify-center bg-black/60 h-full w-full">
         <H2>
           {children}
         </H2>
       </div>
     </div>
 );
};