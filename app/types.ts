export type Review = {
  avatar: string,
  author: string,
  rating: number,
  textContent: string
}

export interface CarDetails {
  id: string,
  price: string,
  year: number,
  brand: string,
  transmission: string,
  seats: number,
  suitcases: number,
  doors: number,
  airConditioner: boolean,
  facilities: string[],
  images: string[]
}

export type CarTag = "popular" | "newCars" | "discount";

export type CarCardType = {
  id: string,
  image: string,
  price: string,
  year: number,
  brand: string,
  model: string,
  fuelCapacity: number,
  transmission: string,
  seats: number,
  tag: CarTag
}

export const CarTagFullName: Record<CarTag, string> = {
  "popular": "Popular",
  "newCars": "New cars",
  "discount": "Reducere"
}

export interface BlogCard {
  id: string,
  title: string,
  image: string,
  createdAt: Date
}

export interface BlogDetails {
  id: string,
  title: string,
  image: string,
  content: string,
  tags: string[],
  createdAt: Date
}