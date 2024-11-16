import {CarCardProps} from "@/app/types";
import CarCard from "@/app/_components/CarCard";
import {JSX} from 'react';

type DivProps = JSX.IntrinsicElements["div"];
interface Props extends DivProps{
  items: CarCardProps[]
}

export default function CarCardsList({items, className, ...props}: Props) {

 return (
  <div className={`flex gap-4 md:gap-8 lg:gap-12 overflow-x-auto scrollbar-hide ${className}`} {...props}>
    {items.map((item) =>
      <CarCard key={item.id} item={item}/>
    )}
  </div>
 );
};