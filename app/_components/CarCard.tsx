import {CarCardProps, CarTagFullName} from "@/app/types";
import {Image} from "@nextui-org/image";
import Link from "next/link";
import {Card} from "@nextui-org/card";

interface Props {
    item: CarCardProps
}

const CarTagDoc = {
    popular: {
        class: "bg-[#FFE1E1] text-[#FF1111]",
        icon: "/icon-fire.svg"
    },
    new: {
        class: "bg-[#D7EEFF] text-[#119BFF]",
        icon: "/icon-car.svg"
    },
    discount: {
        class: "bg-[#F1FFF1] text-[#00CE3A]",
        icon: "/icon-dollar.svg"
    },
}

function CarTag({tag}: { tag: CarCardProps["tag"] }) {
    if(tag === 'all') {
        return;
    }
    return <div className={`absolute left-4 bottom-4 md:bottom-8 md:left-8 z-10 rounded-default w-max px-3 h-[30px] md:h-[42px] font-medium
   flex items-center justify-center gap-[10px] text-xs md:text-base ${CarTagDoc[tag].class}`}
    >
        <Image src={CarTagDoc[tag].icon} alt={tag} className="h-[16px] w-[16px] md:h-[24px] md:w-[24px]"/>
        <p>{CarTagFullName[tag]}</p>
    </div>
}

export default function CarCard({item}: Props) {
    return (
        <Card
          as={Link}
          className="min-w-[220px] md:min-w-[340px] max-w-[20%] bg-transparent hover:opacity-90 !transition-opacity"
          href={`/services/rent/${item.id}`}
          isPressable
        >
            <div className="relative">
                <Image
                  className="rounded-default aspect-[3/2] object-cover"
                  src={item.image}
                  alt={item.model}/>
                <CarTag tag={item.tag}/>
            </div>
            <div className="mt-3 md:mt-5 flex flex-col gap-2 md:gap-3">
                <p className="text-xl md:text-[27px] font-semibold">
                    {item.price} €
                </p>
                <p className="text-lg md:text-xl font-medium">
                    {item.brand}
                </p>
                <p className="text-sm md:text-base text-[#808080]">
                    {item.model}, {item.year}
                </p>
                <div className="flex gap-2 md:gap-4 pl-1 items-center font-medium text-xs md:text-base">
                    <div className="flex gap-[6px] items-center">
                        <Image radius="none" src="/gas-station-icon.svg" alt="gas station icon"
                               className="max-w-[18px] md:max-w-[24px]"/>
                        <p>{item.fuelCapacity}</p>
                    </div>
                    <div className="flex gap-[6px] items-center">
                        <Image radius="none" src="/transmission-icon.svg" alt="transmission icon"
                               className="max-w-[18px] md:max-w-[24px]"/>
                        <p>{item.transmission}</p>
                    </div>
                    <div className="flex gap-[6px] items-center">
                        <Image radius="none" src="/2-people-icon.svg" alt="people icon"
                               className="max-w-[18px] md:max-w-[24px]"/>
                        <p>{item.seats}</p>
                    </div>
                </div>
            </div>
        </Card>
    );
};