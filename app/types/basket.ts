export type BasketElement = {
    id: number;
    name: string;
    count: number;
    price: number;
};

export type BasketType = {
    [key: string]: BasketElement;
}