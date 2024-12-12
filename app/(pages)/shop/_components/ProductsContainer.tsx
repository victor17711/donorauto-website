'use client'
import ShopFilters from "@/app/(pages)/shop/_components/ShopFilters";
import ShopCardsList from "@/app/(pages)/shop/_components/ShopCardsList";
import type {ShopCardProps} from "@/app/types";
import {useEffect, useRef, useState} from "react";
import {get} from "@/app/lib/utils/request";
import {ProductItemResponse} from "@/app/types/product";
import {debounce} from "lodash";

export default function ProductsContainer() {
    const [selectedCategory, setSelectedCategory] = useState<number[]>([]);
    const [search, setSearch] = useState<string>('');
    const [products, setProducts] = useState<ShopCardProps[]>([]);

    const fetchProducts = useRef(
        debounce((filters) => {
            get(`/products/?categories=${filters.categories}&search=${filters.search}`)
                .then((response) => {
                    if (response.success) {
                        setProducts(response.data.map(
                            (product: ProductItemResponse) =>
                                ({
                                    id: product.id,
                                    title: product.title,
                                    price: product.price_discount,
                                    priceWithDiscount: product.price,
                                    image: product.images?.[0] ?? '',
                                    category: product.category.name,

                                })
                        ));
                    }
                });
        }, 300)
    );

    useEffect(() => {
        const filters = {
            search: search ?? '',
            categories: selectedCategory.join(','),
        };

        fetchProducts.current(filters);
    }, [selectedCategory, search]);

    return (
        <div className="flex flex-col md:flex-row gap-10 md:gap-[3%] mt-10 items-start">
            <ShopFilters className="w-full md:w-[35%] md:sticky md:top-24"
                         setSelectedCategory={setSelectedCategory}
                         setSearch={setSearch}/>
                <ShopCardsList
                    items={products}
                    className="w-full"
                />
        </div>
    );
};