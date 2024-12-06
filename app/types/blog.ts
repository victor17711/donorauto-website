export type PostItemResponse = {
    id: number;
    title: string;
    description: string;
    image: string;
    tags: {
        id: number;
        name: string;
    }[];
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
    created_at: string;
}