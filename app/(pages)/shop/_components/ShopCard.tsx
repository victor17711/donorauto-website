import {Link} from "@nextui-org/link";
import type {ShopCardProps} from "@/app/types";
import {Image} from "@nextui-org/image";
import {Card, CardProps} from "@nextui-org/card";
import {Button} from "@nextui-org/react";

interface Props extends CardProps {
  item: ShopCardProps
}

export default function ShopCard({item, className, ...props}: Props) {

  return (
      <Card
          as={Link}
          isPressable
          href={`/shop/${item.id}`}
          className={`w-full flex flex-col gap-3 text-white items-start rounded-default shadow-none bg-transparent ${className}`}
          {...props}
      >
        <Image
            src={item.image}
            alt={item.title}
            className="rounded-default aspect-[14/11] object-cover"
        />
        <p>
          {item.category}
        </p>
        <p className="font-semibold text-xl">
          {item.title}
        </p>
        <div className="font-semibold">
          {item.priceWithDiscount
              ? <div className="flex gap-2 ">
                  <span className="line-through text-[#C2C2C2]">
                    {item.price} MDL
                  </span>
                  <span className="text-xl text-primary">
                    {item.priceWithDiscount} MDL
                  </span>
                </div>
              : <span className="text-xl text-primary">
                  {item.price} MDL
                </span>}
        </div>
        <Button
          radius="full"
          className="px-8 xl:px-10 bg-primary text-lg mb-2"
        >
          Adaugă în coș
        </Button>
      </Card>
  );
};