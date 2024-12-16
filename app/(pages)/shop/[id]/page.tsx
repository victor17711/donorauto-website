import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {type ShopCardProps, ShopDetailsProps} from "@/app/types";
import ShopImageSlider from "@/app/(pages)/shop/_components/ShopImageSlider";
import {Divider} from "@nextui-org/react";
import ShopAddToCart from "@/app/(pages)/shop/_components/ShopAddToCart";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import ShopCardsList from "@/app/(pages)/shop/_components/ShopCardsList";
import {get} from "@/app/lib/utils/request";
import {ProductItemResponse} from "@/app/types/product";
import {redirect} from "next/navigation";
import {Metadata} from "next";
import {domain, locale, seoMetaData, siteName, sizes, type} from "@/app/lib/seo/metadata";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import BasketWrapper from "../_components/BasketWrapper";

interface Props {
    params: { id: string }
}

export async function generateMetadata(context: { params: Promise<{ id: string }> }): Promise<Metadata> {
    let product: ProductItemResponse | undefined;
    const id = (await context.params).id;
    const response = await get(`/cars/${id}`);

    if (response.success) {
        product = response.data;
    }

    if (!product) {
        return seoMetaData?.shop;
    }

    const title = product.meta_title ?? seoMetaData?.shop.title;
    const description = product.meta_description ?? seoMetaData?.shop.description;
    const keywords = product.meta_keywords ?? seoMetaData?.shop.keywords;

    return {
        title,
        description,
        keywords,
        openGraph: {
            title,
            description,
            url: `${domain}/shop/${product.id}`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: description,
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: title,
            description: description,
            images: [`${domain}/project-logo.svg`],
        },
    };
}

export default async function Page({params: {id}}: Props) {
    let product: ShopDetailsProps | undefined;

    const response = await get(`/products/${id}`);
    if (response.success) {
        const item = response.data as ProductItemResponse;
        product = {
            id: item.id,
            title: item.title,
            price: item.price,
            images: item.images,
            category: item.category.name,
            description: item.description,
            shippingAndDelivery: item.delivery,
        };
    }

    if (!product) {
        redirect('/shop');
        return;
    }

    const recommendsProducts: ShopCardProps[] = [];
    const responseRecommends = await get(`/products/recommended/${id}/`);
    if (responseRecommends.success) {
        responseRecommends.data.forEach((product: ProductItemResponse) => {
            recommendsProducts.push({
                id: product.id,
                title: product.title,
                price: product.price_discount,
                priceWithDiscount: product.price,
                image: product.images?.[0] ?? '',
                category: product.category.name,
            });
        });
    }

    return (
        <>
            <BasketWrapper>
                <RootNavbar/>
                <main>
                    <SectionWrapper className="mt-10 flex flex-col gap-10">
                        <HeaderWithBackground
                            background="bg-[url(/insurance-background.png)]"
                            subtitle={<p className="text-[36px]">{product.category}</p>}
                        >
                            {product.title}
                        </HeaderWithBackground>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-start relative">
                            <ShopImageSlider images={product.images}/>
                            <div
                                className="rounded-default px-9 py-7 flex flex-col justify-between gap-6 bg-[#252525] font-medium sticky top-24">
                                <div className="flex flex-col">
                                    <p className="text-[40px] md:text-[60px]">
                                        {product.price} MDL
                                    </p>
                                    <Divider className="bg-white/30"/>
                                    <p className="text-[28px] md:text-[36px] mt-4">
                                        {product.title}
                                    </p>
                                    <div className={`${plusJakartaSansFont.className} mt-4 text-xl leading-relaxed`}
                                         dangerouslySetInnerHTML={{__html: product.description}}>
                                    </div>
                                </div>
                                <ShopAddToCart product={product} id={id}/>
                            </div>
                        </div>
                        <div className="rounded-default px-9 py-7 flex flex-col bg-[#252525] gap-4 font-medium">
                            <h3 className="text-[36px]">
                                Cumparare și livrare
                            </h3>
                            <p className={`${plusJakartaSansFont.className} text-[22px] lg:pr-40`}>
                                {
                                    product.shippingAndDelivery
                                }
                            </p>
                        </div>
                    </SectionWrapper>
                    <SectionWrapper className="mt-10 mb-16">
                        <p className="text-[36px] font-medium">
                            Related products
                        </p>
                        <ShopCardsList
                            className="mt-4"
                            items={recommendsProducts}
                            isHorizontal
                        />
                    </SectionWrapper>
                </main>
                <Footer/>
            </BasketWrapper>
        </>
    );
};