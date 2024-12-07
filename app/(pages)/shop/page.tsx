import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import ShopFilters from "@/app/(pages)/shop/_components/ShopFilters";
import ShopCardsList from "@/app/(pages)/shop/_components/ShopCardsList";
import {shopCardsArr} from "@/app/lib/constants";
import {nanoid} from "nanoid";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import {ProductItemResponse} from "@/app/types/product";
import {get} from "@/app/lib/utils/request";
import {ShopCardProps} from "@/app/types";

export const metadata: Metadata = seoMetaData?.shop;

export default async function Page() {
    const products: ShopCardProps[] = [];

    const response = await get('/products');
    if(response.success) {
        response.data.forEach((product: ProductItemResponse) => {
            products.push({
                id: product.id,
                title: product.name,
                price: product.price,
                priceWithDiscount: product.price_discount,
                image: product.images?.[0] ?? '',
                category: product.category.name,

            });
        });
    }

    return (
        <SectionWrapper className="mt-10 mb-20">
            <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
                Magazin
            </HeaderWithBackground>
            <div className="flex flex-col md:flex-row gap-10 md:gap-[3%] mt-10 items-start">
                <ShopFilters className="w-full md:w-[35%] md:sticky md:top-24"/>
                <ShopCardsList
                    items={products}
                    className="w-full"
                />
            </div>
        </SectionWrapper>
    );
};