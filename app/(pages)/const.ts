import {Review} from "@/app/types";

export const servicesArr = [
    {
        image: "/tow-truck.svg",
        imageAlt: "Evacuator Auto",
        text: "Servicii rapide și sigure de tractare",
        buttonText: "Evacuator",
        buttonLink: "/services/car-evacuation",
    },
    {
        image: "/tow-truckd.svg",
        imageAlt: "Asigurări Auto",
        text: "Asigurări RCA și CASCO personalizate",
        buttonText: "Detalii",
        buttonLink: "/services/insurance",
    },
    {
        image: "/key.svg",
        imageAlt: "Chirie Auto",
        text: "Închirieri auto accesibile pentru toți",
        buttonText: "Arendează maşina",
        buttonLink: "/services/rent",
        extended: true,
    },
    {
        image: "/service.svg",
        imageAlt: "Service Auto",
        text: "Reparații și întreținere auto profesionale",
        buttonText: "Detalii",
        buttonLink: "https://donorauto-autoservice.md/wp/",
        extended: true,
    },
    {
        image: "/tow-truck.svg",
        imageAlt: "Tractari Mașini",
        text: "Tractare eficientă pentru orice situație",
        buttonText: "Rental Car",
        buttonLink: "/services/rent/details",
    },
    {
        image: "/tow-truckd.svg",
        imageAlt: "Închirieri Vehicule",
        text: "Vehicule specializate pentru orice nevoie",
        buttonText: "Rental Car",
        buttonLink: "/services/rent",
    },
];

export const insuranceCards = [
    {
        image: "/icon-search.svg",
        imageAlt: "RCA",
        imgBackgroundColor: "bg-[#EE4343]",
        title: "Asigurare RCA",
        text: "Protecție obligatorie pentru vehiculul tău. Asigură-te că ești în conformitate cu legislația în vigoare.",
    },
    {
        image: "/tow-truckd.svg",
        imageAlt: "CASCO",
        imgBackgroundColor: "bg-[#EE4343]",
        title: "Asigurare CASCO",
        text: "Siguranță completă pentru vehiculul tău în caz de furt sau daune. Alege protecția completă.",
    },
    {
        image: "/service.svg",
        imageAlt: "Cartea Verde",
        imgBackgroundColor: "bg-[#4361EE]",
        title: "Asigurare Cartea Verde",
        text: "Călătorește liniștit în afara țării cu asigurarea internațională Cartea Verde.",
    },
]

export const reviewsMap: Review[] = [
    {
        textContent: "Am avut o experiență excelentă cu Donor Auto! Serviciul de tractări auto a fost rapid și profesionist. Recomand cu încredere tuturor!",
        author: "Ion Popescu",
        avatar: "#",
        rating: 5
    },
    {
        textContent: "Echipa Donor Auto m-a ajutat să obțin asigurarea RCA fără complicații. Sunt foarte mulțumită de serviciile lor prietenoase și eficiente.",
        author: "Maria Ciobanu",
        avatar: "#",
        rating: 5
    },
    {
        textContent: "Am închiriat o mașină de la Donor Auto pentru o călătorie în weekend și totul a decurs perfect. Mașină în stare impecabilă și prețuri accesibile!",
        author: "Vasile Rusu",
        avatar: "#",
        rating: 5
    }
]