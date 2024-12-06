export type ModelFilter = {
    id: number;
    brand_id: number;
    name:string;
}

export type BrandFilter = {
    id: number;
    name: string;
    models: ModelFilter[]
}

export type SeatFilter = {
    id: number;
    name: string;
}

export type LocationFilter = {
    id: number;
    name: string;
    price: number;
}

export type InsuranceFilter = {
    id: number;
    name: string;
    price: number;
}