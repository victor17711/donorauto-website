import {BlogCardProps, ShopCardProps} from "@/app/types";
import {nanoid} from "nanoid";
import {carServiceLink, carWashLink} from "@/app/lib/links";

// Fillers

export const serviceCardsArr = [
  {
    image: "bg-[url(/insurance-background.png)]",
    title: "ASIGURARE",
    text: "AUTO",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/services/insurance",
    titleClass: "xl:text-[43px]"
  },
  {
    image: "bg-[url(/car-rent-background.png)]",
    title: "RENT",
    text: "ARENDĂ MAŞINI",
    width: "w-[100%] md:w-[48%] lg:w-[27%]",
    href: "/services/rent"
  },
  {
    image: "bg-[url(/car-service-background.jpeg)]",
    title: "SERVICE",
    text: "AUTO SERVICE",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: carServiceLink
  },
  {
    image: "bg-[url(/evacuator-background.png)]",
    title: "EVACUATOR",
    text: "EVACUARE AUTO",
    width: "w-[100%] md:w-[48%] lg:w-[38%]",
    href: "/services/car-evacuation"
  },
  {
    image: "bg-[url(/car-wash-background.jpeg)]",
    title: "SPĂLĂTORIE",
    text: "AUTO SPĂLĂTORIE",
    width: "w-[100%] lg:w-[58%]",
    href: carWashLink
  }
]

export const blogsArr: BlogCardProps[] = [
  {
    id: nanoid(),
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    image: "https://s3-alpha-sig.figma.com/img/0ee1/d96d/d2ea1ef9203a454c01d624900c3ef713?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=mJKAS5DA9~R8G8b666DRJJNiU1apihr2azHcVTdTRUtcI6lypNy5F8EORDrk6hLxMmUDDLP9HLWcaY6eg1M0WWZ1m4ADa7gcp53~FnZPMPoXMSiXZipmCRBqDVQexbIOPwAIotgy3Rd-RsqJLVcKwSWExgC5cepcZ~4LeiO1-9UooL1JV1CGDQw9kZkyIdNcyFOxmFhwSfW1T8Vn~N45-XdkjMBbZbOKNEHRQQQW0t-BplsRvyPlA~-2j3TQHmBR3-APSliTe9TI5FVx6H-igMvpjOYf2iIVwbS~5kyOuYyV3RLsfoQOnsecPLLYi~xGkRYP0bfMCSE7eORZIVt43A__",
    createdAt: new Date()
  },
  {
    id: nanoid(),
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    image: "https://s3-alpha-sig.figma.com/img/2953/688e/82c8abd0dca39a154d179409d76ee6db?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=aH~0x~TqFFZ~r-kKZPDAzENe418Rkm4xaZ0~nABgl1JV1-RZ6FKuYwXW0IgMZalWWbS2DeSGgAf0FlC12H~OpWEKoy9IR9jPRqIIiTRddUmQAV~EzTVWF9R9pLev2rUIOzbdnBTrGvbG4rTadu-DlmHvHXTwzYnj5B-BfrrFDaM9tr7ApRN-vqXtboW~rj24QQxEHj0RZnfhX~j63Q-Dyx7JqFoAskSAB8vJBetyDhVaoCiUwu1OqEHwfHClq7XA32~3bGeB7n0KecR3XpMSQYUshvwNF0bMZGEN63MM4TvblLbdj~dDaKrhLyKOOICI9ixli1nxoKN-Por-nrxWYQ__",
    createdAt: new Date()
  },
  {
    id: nanoid(),
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    image: "https://s3-alpha-sig.figma.com/img/3ca8/a21f/eaff6e90f644115feaf0bc9d0dfe05ae?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=OwM0IN8XMk0L4qFosPYn-~L8gTaP6axvSUNrD0d~m8ryraaVfxwz~sYCki~JJUWkWZ3KeXm-qwwhW~GOaQikta9AvX077ukshUd70mcMzZIaSurNuV-jNSsGjEIkTv0CMD9BwnCfpfn3t9KVEZJbO3xve0u2fo5TzK1ujCLQRI3o8zuPYn1NKgj7bC3zHXwF6wJuywTY5bvK2O-LeRkZZSkLSIHFSu0~lMMrRp6NZFmoMs9THq3QmqNlD76eYC8DjZEoDrsbN2nqe~XjRlydxB7fleX69OkgU9FpyLtL85M2KDnm3BJ1zUdIIME1nY4OS-YgkSC8wDLe46UN4BWuqQ__",
    createdAt: new Date()
  }
];

export const shopCardsArr: ShopCardProps[] = [
  {
    id: nanoid(),
    image: "/car-image.jpeg",
    title: "Lorem ipsum dolor sit",
    price: 2999,
    priceWithDiscount: 1999,
    category: "Category"
  },
  {
    id: nanoid(),
    image: "/car-image.jpeg",
    title: "Lorem ipsum dolor sit",
    price: 2999,
    category: "Category"
  },
  {
    id: nanoid(),
    image: "/car-image.jpeg",
    title: "Lorem ipsum dolor sit",
    price: 2999,
    category: "Category"
  }
]