export type ProductItemResponse = {
    id: number;
    name: string;
    price: number;
    price_discount: number;
    description: string;
    images: string[];
    category: {
        id: number;
        name: string;
    };
}