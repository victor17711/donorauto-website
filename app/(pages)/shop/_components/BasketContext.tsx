import React, { createContext, useContext } from "react";
import { BasketType, BasketElement } from "@/app/types/basket";
import {useLocalStorage} from "@/app/lib/utils/local";

interface BasketContextType {
    basket: BasketType;
    addToBasket: (product: BasketElement) => void;
    removeFromBasket: (productId: string) => void;
    clearBasket: () => void;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [basket, setBasket] = useLocalStorage<BasketType>("basket", {});

    const addToBasket = (product: BasketElement) => {
        setBasket((prevBasket) => {
            const existingProduct = prevBasket[product.id];

            if (existingProduct) {
                return {
                    ...prevBasket,
                    [product.id]: {
                        ...existingProduct,
                        count: existingProduct.count + product.count,
                    },
                };
            }

            return {
                ...prevBasket,
                [product.id]: product,
            };
        });
    };

    const removeFromBasket = (productId: string) => {
        setBasket((prevBasket) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { [productId]: _, ...rest } = prevBasket;
            return rest;
        });
    };

    const clearBasket = () => {
        setBasket({});
    };

    return (
        <BasketContext.Provider value={{ basket, addToBasket, removeFromBasket, clearBasket }}>
            {children}
        </BasketContext.Provider>
    );
};

export const useBasket = () => {
    const context = useContext(BasketContext);
    if (!context) {
        throw new Error("useBasket must be used within a BasketProvider");
    }
    return context;
};
