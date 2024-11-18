import {BlogCardProps, CarCardProps, ShopCardProps} from "@/app/types";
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

export const carCardsArr: CarCardProps[] = [
  {
    id: "ughudha134",
    image: "https://s3-alpha-sig.figma.com/img/40fd/e850/3f04f4649de07ca9c0b9bb4c46dcec36?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=I7PEJiHE3S4tFOePsVhyF0ajKXlSKW-7gPXOG21Zu3LX1gjoa5KxEsZl1WxvBKT~fNRj8KHJSt6fZ1g-vOllTFmyA93ei-0d3vmRHiVzWfbc8eJ0~nJUPHn164F1msZ725QrR1A2cu~TI~ybxTuTYmDJvSBxZ4-VK1ZnW-b4oWr1HSHatlGv2k6nvRi7W5FdT-ejjF~tneClJqwMDjm6sKn3-JgctwiKtGjUPEUsL7YmAMPtMTg851oz~R50hnEwFXITKmHkULiSyKBCiGlaF68l-ByjF2Qqu~LypAtUoUwwOE8c4CIExmF-UmmHgR46b32YYR-AITCUGUMgk3SoUw__",
    price: "$25,000",
    year: 2022,
    brand: "Toyota",
    model: "Corolla",
    fuelCapacity: 60,
    transmission: "Automatic",
    seats: 5,
    tag: "popular",
  },
  {
    id: "duhf7wv",
    image: "https://s3-alpha-sig.figma.com/img/d9aa/5126/5da1a270f99f8a60f482efeac99bd783?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=hrmT1UlM7cwrdZszr1hD6N-CSy1fJPeBWEuEl8CTGDeBf~CO-1gLN2DKpUBEStJ1emuv78HzOFfBsQHGgxXg-kAf5RoefNMIuxMUv~HhTbd-kHz2PY9~FVx48n0loHqMRWx~BVuzkmpppMTSKtpyFgSytxfsB2G3PR6JoeEKw~XOnhyZGWPAElHMHsQd~t-HqxpiHxPRWuMw-dk0dqxogpJ3q8BCx24kpm7dvj5yrWPfXVuDbo1WXVtAQFU1M1zW86Xqn1xeeavm8Jo804fEP-oMxx2eyRQE5Xqi5D8~NnCMdiKFfg0WvjZ4n9Kct4aiLaLVUnAhtQTRvZZxjgMcFw__",
    price: "$45,000",
    year: 2023,
    brand: "Ford",
    model: "Mustang",
    fuelCapacity: 16,
    transmission: "Manual",
    seats: 4,
    tag: "newCars",
  },
  {
    id: "asdf99",
    image: "https://s3-alpha-sig.figma.com/img/4674/a6d6/14e9bda172f024f69d80421d0ed74ab8?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=DS8duKWX9GD6aHFQOkRYriw0ZRW6AcEHG-~PPHznBjwsLsBMIvFyfkqAA2bSDfOPU-1MS5dgrSxTaoIEwjR8HljAY7niF1~a6ghF-tiyOrIx31yUOOd5bn0SMaFP5qIakkyar4GRU8V4BHXyxK2H~I2qywjLgr5UqKWn7h9ziGXM605HVNs5CCZFLvikljUtDuhqS-gQhu48TvnP~nJtGkFt1d1bi4U7-6YAqcqt14tRTbNBkO2tv-nXWT~n~bGOCO0n2g9Oy-rwYqbN7eluYvT5g-KQ9~W32HVmiL2aYFnSZ1UUKFrkDR1-dAcw50~f854rwXiAvapdUHRi0lXvFA__",
    price: "$15,000",
    year: 2019,
    brand: "Honda",
    model: "Civic",
    fuelCapacity: 12,
    transmission: "Automatic",
    seats: 5,
    tag: "discount",
  },
  {
    id: "jdsf0fdl",
    image: "https://s3-alpha-sig.figma.com/img/8084/e987/6cfa3a24a2fd0873a8d0e690ed8bffc8?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=eB5w5JYw-aInEDldqdldI-s2G1QT8ASpwwB59foR819uIr-26-aaj~WCwi93cPO2rmQpfl19IWPIlbhB3T6S2k7ySpTTYyTLMIIHFfDqzl5EecMx~xXGABR3kHJ5m7UsCf~FSBvW8~-mlf65Zda3a-Nb8RB5q8MDIr7XirtmVaRKhGmflNQtvigGPr8qSQcjXIWhcVzvGeogtRvDYovtOD8Lob8~wLQyV4gFGkoANm1OQT1Sc6tLNourI9SZNYLtIa0acYjIUp~QkykRyJxvfhL2sH-fRg0C~PMgpV8LwwZfABDbgUl48fxcIv3Z9CkOKwqFmMBZ1zpkUrPflDUKOg__",
    price: "$60,000",
    year: 2023,
    brand: "Tesla",
    model: "Model S",
    fuelCapacity: 100,
    transmission: "Automatic",
    seats: 5,
    tag: "newCars",
  },
  {
    id: "sdla90ad",
    image: "https://s3-alpha-sig.figma.com/img/40fd/e850/3f04f4649de07ca9c0b9bb4c46dcec36?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=I7PEJiHE3S4tFOePsVhyF0ajKXlSKW-7gPXOG21Zu3LX1gjoa5KxEsZl1WxvBKT~fNRj8KHJSt6fZ1g-vOllTFmyA93ei-0d3vmRHiVzWfbc8eJ0~nJUPHn164F1msZ725QrR1A2cu~TI~ybxTuTYmDJvSBxZ4-VK1ZnW-b4oWr1HSHatlGv2k6nvRi7W5FdT-ejjF~tneClJqwMDjm6sKn3-JgctwiKtGjUPEUsL7YmAMPtMTg851oz~R50hnEwFXITKmHkULiSyKBCiGlaF68l-ByjF2Qqu~LypAtUoUwwOE8c4CIExmF-UmmHgR46b32YYR-AITCUGUMgk3SoUw__",
    price: "$35,000",
    year: 2021,
    brand: "BMW",
    model: "X3",
    fuelCapacity: 17,
    transmission: "Automatic",
    seats: 5,
    tag: "popular",
  },
  {
    id: "idsfj08",
    image: "https://s3-alpha-sig.figma.com/img/4674/a6d6/14e9bda172f024f69d80421d0ed74ab8?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=DS8duKWX9GD6aHFQOkRYriw0ZRW6AcEHG-~PPHznBjwsLsBMIvFyfkqAA2bSDfOPU-1MS5dgrSxTaoIEwjR8HljAY7niF1~a6ghF-tiyOrIx31yUOOd5bn0SMaFP5qIakkyar4GRU8V4BHXyxK2H~I2qywjLgr5UqKWn7h9ziGXM605HVNs5CCZFLvikljUtDuhqS-gQhu48TvnP~nJtGkFt1d1bi4U7-6YAqcqt14tRTbNBkO2tv-nXWT~n~bGOCO0n2g9Oy-rwYqbN7eluYvT5g-KQ9~W32HVmiL2aYFnSZ1UUKFrkDR1-dAcw50~f854rwXiAvapdUHRi0lXvFA__",
    price: "$20,000",
    year: 2020,
    brand: "Chevrolet",
    model: "Malibu",
    fuelCapacity: 15,
    transmission: "Automatic",
    seats: 5,
    tag: "discount",
  },
  {
    id: "ofasd09",
    image: "https://s3-alpha-sig.figma.com/img/d9aa/5126/5da1a270f99f8a60f482efeac99bd783?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=hrmT1UlM7cwrdZszr1hD6N-CSy1fJPeBWEuEl8CTGDeBf~CO-1gLN2DKpUBEStJ1emuv78HzOFfBsQHGgxXg-kAf5RoefNMIuxMUv~HhTbd-kHz2PY9~FVx48n0loHqMRWx~BVuzkmpppMTSKtpyFgSytxfsB2G3PR6JoeEKw~XOnhyZGWPAElHMHsQd~t-HqxpiHxPRWuMw-dk0dqxogpJ3q8BCx24kpm7dvj5yrWPfXVuDbo1WXVtAQFU1M1zW86Xqn1xeeavm8Jo804fEP-oMxx2eyRQE5Xqi5D8~NnCMdiKFfg0WvjZ4n9Kct4aiLaLVUnAhtQTRvZZxjgMcFw__",
    price: "$55,000",
    year: 2023,
    brand: "Audi",
    model: "Q5",
    fuelCapacity: 18,
    transmission: "Automatic",
    seats: 5,
    tag: "newCars",
  },
];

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
    image: "https://s3-alpha-sig.figma.com/img/2953/688e/82c8abd0dca39a154d179409d76ee6db?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=aH~0x~TqFFZ~r-kKZPDAzENe418Rkm4xaZ0~nABgl1JV1-RZ6FKuYwXW0IgMZalWWbS2DeSGgAf0FlC12H~OpWEKoy9IR9jPRqIIiTRddUmQAV~EzTVWF9R9pLev2rUIOzbdnBTrGvbG4rTadu-DlmHvHXTwzYnj5B-BfrrFDaM9tr7ApRN-vqXtboW~rj24QQxEHj0RZnfhX~j63Q-Dyx7JqFoAskSAB8vJBetyDhVaoCiUwu1OqEHwfHClq7XA32~3bGeB7n0KecR3XpMSQYUshvwNF0bMZGEN63MM4TvblLbdj~dDaKrhLyKOOICI9ixli1nxoKN-Por-nrxWYQ__",
    title: "Lorem ipsum dolor sit",
    price: 2999,
    priceWithDiscount: 1999,
    category: "Category"
  },
  {
    id: nanoid(),
    image: "https://s3-alpha-sig.figma.com/img/0ee1/d96d/d2ea1ef9203a454c01d624900c3ef713?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=mJKAS5DA9~R8G8b666DRJJNiU1apihr2azHcVTdTRUtcI6lypNy5F8EORDrk6hLxMmUDDLP9HLWcaY6eg1M0WWZ1m4ADa7gcp53~FnZPMPoXMSiXZipmCRBqDVQexbIOPwAIotgy3Rd-RsqJLVcKwSWExgC5cepcZ~4LeiO1-9UooL1JV1CGDQw9kZkyIdNcyFOxmFhwSfW1T8Vn~N45-XdkjMBbZbOKNEHRQQQW0t-BplsRvyPlA~-2j3TQHmBR3-APSliTe9TI5FVx6H-igMvpjOYf2iIVwbS~5kyOuYyV3RLsfoQOnsecPLLYi~xGkRYP0bfMCSE7eORZIVt43A__",
    title: "Lorem ipsum dolor sit",
    price: 2999,
    category: "Category"
  },
  {
    id: nanoid(),
    image: "https://s3-alpha-sig.figma.com/img/0ee1/d96d/d2ea1ef9203a454c01d624900c3ef713?Expires=1732492800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=mJKAS5DA9~R8G8b666DRJJNiU1apihr2azHcVTdTRUtcI6lypNy5F8EORDrk6hLxMmUDDLP9HLWcaY6eg1M0WWZ1m4ADa7gcp53~FnZPMPoXMSiXZipmCRBqDVQexbIOPwAIotgy3Rd-RsqJLVcKwSWExgC5cepcZ~4LeiO1-9UooL1JV1CGDQw9kZkyIdNcyFOxmFhwSfW1T8Vn~N45-XdkjMBbZbOKNEHRQQQW0t-BplsRvyPlA~-2j3TQHmBR3-APSliTe9TI5FVx6H-igMvpjOYf2iIVwbS~5kyOuYyV3RLsfoQOnsecPLLYi~xGkRYP0bfMCSE7eORZIVt43A__",
    title: "Lorem ipsum dolor sit",
    price: 2999,
    category: "Category"
  }
]