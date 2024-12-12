"use client"

import React, {JSX, useEffect, useState} from "react";
import {Accordion, AccordionItem, Divider, Input, Listbox, ListboxItem} from "@nextui-org/react";
import {get} from "@/app/lib/utils/request";
import {Categories} from "@/app/types/shop";

type Div = JSX.IntrinsicElements["div"];
interface Props extends Div {
    setSelectedCategory: React.Dispatch<React.SetStateAction<number[]>>,
    setSearch: React.Dispatch<React.SetStateAction<string>>,
}

export default function ShopFilters({className, setSelectedCategory, setSearch, ...props}: Props) {
    const [categories, setCategories] = useState<Categories[]>([]);

    useEffect(() => {
        get('/filters/shop')
            .then((response) => {
                if (response.success) {
                    setCategories(response.data.categories);
                }
            });
    }, [])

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
                onChange={(e) => setSearch(e.target.value)}
            />
            <Divider className="w-[97%] mx-auto bg-white/30"/>
            <div className="text-lg md:text-xl font-semibold text-white">
                <p className="ml-1">Filtru</p>
                <Accordion
                    className="p-2"
                    showDivider={false}
                    selectedKeys={["Categoria"]}
                >
                            <AccordionItem
                                key="Categoria"
                                title="Categoria"
                                aria-label="Categoria"
                                classNames={{
                                    trigger: "py-1 mx-[-4px]",
                                    indicator: "text-white",
                                    content: "p-0"
                                }}
                            >
                                <Listbox
                                    selectionMode="multiple"
                                    onSelectionChange={(keys) => {
                                        const selectedIds = Array.from(keys).map((key) => parseInt(key.toString()));
                                        setSelectedCategory(selectedIds);
                                    }}
                                >
                                    {categories.map((category) =>
                                        <ListboxItem key={category.id} textValue={category.name}>
                                            {category.name}
                                        </ListboxItem>
                                    )}
                                </Listbox>
                            </AccordionItem>
                </Accordion>
            </div>
        </div>
    );
};