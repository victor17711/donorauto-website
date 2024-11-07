import {CarCardType} from "@/app/types";
import CarCard from "@/app/_components/CarCard";


interface Props{
  items: CarCardType[]
}

export default function CarCardsList({items}: Props) {

 return (
  <div className="flex gap-4 md:gap-8 lg:gap-12 overflow-x-auto scrollbar-hide">
    {items.map((item) =>
      <CarCard key={item.id} item={item}/>
    )}
  </div>
 );
};