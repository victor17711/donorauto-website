'use client'
import {JSX} from "react";
import type {ShopCardProps} from "@/app/types";
import ShopCard from "@/app/(pages)/shop/_components/ShopCard";
import {useBasket} from "@/app/(pages)/shop/_components/BasketContext";

type DivProps = JSX.IntrinsicElements["div"];

interface Props extends DivProps {
    items: ShopCardProps[],
    isHorizontal?: boolean
}

const getClassName = (isHorizontal: boolean | undefined) => {
    return isHorizontal
        ? "flex overflow-x-auto scrollbar-hide"
        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
}

export default function ShopCardsList({items, className, isHorizontal, ...props}: Props) {
    const { addToBasket } = useBasket();

    return (
        <div
            className={`${getClassName(isHorizontal)} gap-4 md:gap-5 xl:gap-6 ${className}`}
            {...props}
        >
            {items.map(item =>
                <ShopCard
                    className={isHorizontal ? "min-w-[200px] md:min-w-[290px] max-w-80 md:max-w-96" : ""}
                    key={item.id}
                    item={item}
                    addToBasket={() => addToBasket({
                        id: item.id,
                        name: item.title,
                        count: 1,
                        price: item.priceWithDiscount ?? item.price
                    })}
                />
            )}
        </div>
    );
};