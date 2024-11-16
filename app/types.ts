export type Review = {
  avatar: string,
  author: string,
  rating: number,
  textContent: string
}

export interface CarDetailsProps {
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

export type CarCardProps = {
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

export interface BlogCardProps {
  id: string,
  title: string,
  image: string,
  createdAt: Date
}

export interface BlogDetailsProps {
  id: string,
  title: string,
  image: string,
  content: string,
  tags: string[],
  createdAt: Date
}

export interface ShopCardProps {
  id: string,
  image: string,
  category: string,
  title: string,
  price: number,
  priceWithDiscount?: number
}

export interface ShopDetailsProps {
  id: string,
  images: string[],
  category: string,
  title: string,
  price: number,
  description: string,
  shippingAndDelivery: string
}