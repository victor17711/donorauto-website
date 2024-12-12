"use client"

import {ChangeEvent, JSX, useState} from "react";
import {Button} from "@nextui-org/react";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {useBasket} from "@/app/(pages)/shop/_components/BasketContext";
import {ShopDetailsProps} from "@/app/types";

type DivProps = JSX.IntrinsicElements["div"];

interface Props extends DivProps {
    id: string,
    product: ShopDetailsProps,
}

export default function ShopAddToCart({className, product, id, ...props}: Props) {
    const {basket, addToBasket, clearBasket} = useBasket();
    const [number, setNumber] = useState(basket?.[id]?.count ?? 0);

    const onDecrease = () => {
        if (number <= 0) return;

        setNumber(prev => prev - 1)
    }

    const onIncrease = () => {
        setNumber(prev => prev + 1);
    }

    const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;

        if (!value || parseInt(value) < 0) {
            setNumber(0);
        } else {
            setNumber(parseInt(value));
        }
    }

    return (
        <div className={`flex gap-3 ${className}`} {...props}>
            <div className="flex gap-2 bg-black rounded-full">
                <Button
                    isIconOnly
                    variant="light"
                    radius="full"
                    className="text-xl"
                    onClick={onDecrease}
                >
                    -
                </Button>
                <input
                    type="number"
                    min={0}
                    value={number}
                    onChange={onInputChange}
                    className={`[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
                  bg-transparent w-10 text-center`}
                />
                <Button
                    isIconOnly
                    variant="light"
                    radius="full"
                    className="text-xl"
                    onClick={onIncrease}
                >
                    +
                </Button>
            </div>
            <Button
                onClick={() =>
                    addToBasket({
                        id: product.id,
                        name: product.title,
                        price: product.price,
                        count: number,
                    })
                }
                radius="full"
                className={`${plusJakartaSansFont.className} font-medium bg-primary text-lg`}
            >
                Adaugă în coș
            </Button>
        </div>
    );
};