"use client"

import {JSX} from "react";
import {Accordion, AccordionItem, Divider, Input, Listbox, ListboxItem} from "@nextui-org/react";

type Props = JSX.IntrinsicElements["div"];

const filters = [
  {
    title: "Categoria",
    keys: Array(4).fill("").map((_, index) => `Categoria ${index + 1}`)
  },
  {
    title: "Marca",
    keys: Array(4).fill("").map((_, index) => `Marca ${index + 1}`)
  },
  {
    title: "Tipul",
    keys: Array(4).fill("").map((_, index) => `Tipul ${index + 1}`)
  }
]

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
          <Accordion
              className="p-2"
            showDivider={false}
          >
            {filters.map(filter =>
              <AccordionItem
                  key={filter.title}
                  title={filter.title}
                  aria-label={filter.title}
                  classNames={{
                    trigger: "py-1 mx-[-4px]",
                    indicator: "text-white",
                    content: "p-0"
                  }}
              >
                <Listbox
                  selectionMode="multiple"
                >
                  {filter.keys.map(key =>
                    <ListboxItem key={key}>
                      {key}
                    </ListboxItem>
                  )}
                </Listbox>
              </AccordionItem>
            )}
          </Accordion>
        </div>
      </div>
  );
};