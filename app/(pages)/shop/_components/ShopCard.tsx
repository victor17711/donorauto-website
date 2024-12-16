'use client'
import type {ShopCardProps} from "@/app/types";
import {Image} from "@nextui-org/image";
import {CardProps} from "@nextui-org/card";
import {Button} from "@nextui-org/react";
import Link from "next/link";
import React from "react";
import {BasketElement} from "@/app/types/basket";

interface Props extends CardProps {
    item: ShopCardProps,
    addToBasket: (product: BasketElement) => void,
}

export default function ShopCard({item, className, addToBasket}: Props) {
    return (
        <>
            <div
                className={`w-full flex flex-col gap-3 text-white items-center sm:items-start rounded-default shadow-none bg-transparent ${className}`}
            >
                <Link href={`/shop/${item.id}`}
                      className={`flex flex-col items-center sm:items-start gap-3 text-white hover:opacity-80 transition-opacity ${className}`}
                >
                    <Image
                        src={item.image}
                        alt={item.title}
                        className="rounded-default w-full aspect-square object-cover mx-auto"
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
                            {item.price && <span className="line-through text-[#C2C2C2]">
                              {item.price} MDL
                            </span>}
                            <span className="text-xl text-primary">
                              {item.priceWithDiscount} MDL
                            </span>
                            </div>

                            : <span className="text-xl text-primary">
                                {item.price} MDL
                              </span>}
                    </div>
                </Link>
                <Button
                    radius="full"
                    className="px-8 xl:px-10 bg-primary text-lg mb-2 w-full sm:w-auto"
                    onClick={() => addToBasket({
                        id: item.id,
                        name: item.title,
                        count: 1,
                        price: item.price,
                    })}
                >
                    Adaugă în coș
                </Button>
            </div>
        </>
    );
};