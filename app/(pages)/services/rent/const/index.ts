import {CarItemResponse} from "@/app/types/cars";

export const carDetailsCard: {
    icon: string,
    title: string,
    key: (keyof CarItemResponse)
}[] = [
    {
        icon: "/icon-car-door.svg",
        title: "Număr uși",
        key: "doors"
    },
    {
        icon: "/icon-passengers.svg",
        title: "Pasageri",
        key: "seats"
    },
    {
        icon: "/icon-transmission.svg",
        title: "Cutia de viteză",
        key: "transmission"
    },
    {
        icon: "/icon-age.svg",
        title: "Anul",
        key: "year"
    },
    {
        icon: "/icon-aircondition.svg",
        title: "Tip Combustibil",
        key: "fuel_type"
    },
    {
        icon: "/icon-passengers.svg",
        title: "Tip Caroserie",
        key: "body"
    }
];