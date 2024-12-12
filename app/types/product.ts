export type ProductItemResponse = {
    id: number;
    title: string;
    price: number;
    price_discount: number;
    description: string;
    images: string[];
    category: {
        id: number;
        name: string;
    };
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
}