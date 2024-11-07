import {Image} from "@nextui-org/image";


interface Props{
  text: string
}

export default function PredHeader({text}: Props) {

 return (
     <div className="flex gap-2 items-center">
       <Image src="/prev-text-star.svg" alt="star"/>
       <p className="text-xl text-primary font-medium tracking-widest">
         {text}
       </p>
     </div>
 );
};