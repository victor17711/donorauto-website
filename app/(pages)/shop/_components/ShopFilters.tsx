"use client"

import {JSX} from "react";
import {Divider, Input, Select, SelectItem} from "@nextui-org/react";

type Props = JSX.IntrinsicElements["div"];

const categories = Array(4).fill("").map((_, index) => `Categoria ${index + 1}`);
const brands = Array(4).fill("").map((_, index) => `Marca ${index + 1}`);
const types = Array(4).fill("").map((_, index) => `Tipul ${index + 1}`);

export default function ShopFilters({className, ...props}: Props) {

  return (
      <div
          className={`flex flex-col gap-6 rounded-default p-5 md:p-7 bg-[#252525] ${className}`}
          {...props}
      >
        <Input
            aria-label="search"
            placeholder="Caută..."
            classNames={{
              input: "placeholder:text-[#9C9C9C] text-lg md:text-xl bg-black placeholder:font-semibold placeholder:text-lg placeholder:md:text-xl bg-transparent",
              innerWrapper: "bg-transparent",
              inputWrapper: "bg-black rounded-default px-8 md:px-12 py-6 md:py-8"
            }}
        />
        <Divider className="w-[97%] mx-auto bg-white/30"/>
        <div className="text-lg md:text-xl font-semibold text-white">
          <p className="ml-1">Filtru</p>
          <Select
              aria-label="category"
              placeholder="Categorie"
              variant="underlined"
              size="sm"
              classNames={{
                trigger: "border-none",
                value: "text-lg md:text-xl font-semibold text-white"
              }}
          >
            {categories.map(category =>
              <SelectItem key={category}>
                {category}
              </SelectItem>
            )}
          </Select>
          <Select
              aria-label="brand"
              placeholder="Marca"
              variant="underlined"
              size="sm"
              classNames={{
                trigger: "border-none",
                value: "text-lg md:text-xl font-semibold text-white"
              }}
          >
            {brands.map(brand =>
                <SelectItem key={brand}>
                  {brand}
                </SelectItem>
            )}
          </Select>
          <Select
              aria-label="type"
              placeholder="Tip"
              variant="underlined"
              size="sm"
              classNames={{
                trigger: "border-none",
                value: "text-lg md:text-xl font-semibold text-white"
              }}
          >
            {types.map(type =>
                <SelectItem key={type}>
                  {type}
                </SelectItem>
            )}
          </Select>
        </div>
      </div>
  );
};