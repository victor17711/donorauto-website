import { BasketType, BasketElement } from "@/app/types/basket";

class BasketRepo {
    private static instance: BasketRepo;
    private basket: BasketType = {};

    private constructor() {}

    static getInstance() {
        if (!BasketRepo.instance) {
            BasketRepo.instance = new BasketRepo();
        }
        return BasketRepo.instance;
    }

    public getBasket() {
        return this.basket;
    }

    public addToBasket(product: BasketElement) {
        const existingProduct = this.basket[product.id];

        if (existingProduct) {
            this.basket = {
                ...this.basket,
                [product.id]: {
                    ...existingProduct,
                    count: existingProduct.count + 1,
                },
            };
        } else {
            this.basket = {
                ...this.basket,
                [product.id]: product,
            };
        }
    }

    public removeFromBasket(productId: string) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { [productId]: _, ...rest } = this.basket;
        this.basket = rest;
    }

    public clearBasket() {
        this.basket = {};
    }
}

export default BasketRepo;
