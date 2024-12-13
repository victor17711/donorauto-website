import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import React from "react";
import Footer from "@/app/_components/Footer";
import BasketWrapper from "@/app/(pages)/shop/_components/BasketWrapper";
import RootNavbar from "@/app/_components/Navbar";
import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import ProductsContainer from "@/app/(pages)/shop/_components/ProductsContainer";
import ShoppingBasket from "@/app/_components/ShoppingBasket";

export const metadata: Metadata = seoMetaData?.shop;

export default async function Page() {
    return (
        <>
            <BasketWrapper>
                <RootNavbar/>
                <main>
                    <SectionWrapper className="mt-10 mb-20">
                        <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
                            Magazin
                        </HeaderWithBackground>
                        <ProductsContainer/>
                    </SectionWrapper>
                </main>
            </BasketWrapper>
            <Footer/>
        </>
    );
};