import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import CarServiceCards from "@/app/_components/CarServiceCards";
import {serviceCardsArr} from "@/app/lib/constants";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import Footer from "@/app/_components/Footer";
import React from "react";
import RootNavbar from "@/app/_components/Navbar";

export const metadata: Metadata = seoMetaData?.services;


export default async function Page() {

    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper extended className="pt-14 pb-48 flex flex-col items-center overflow-hidden">
                    <p className="text-xl text-[#EE4343] font-medium tracking-widest">
                        SERVICII
                    </p>
                    <H2 className="mt-[20px]">
                        DESCOPERĂ SERVICIILE NOASTRE
                    </H2>
                    <CarServiceCards items={serviceCardsArr} className="mt-[80px]"/>
                </SectionWrapper>
            </main>
            <Footer/>
        </>
    );
};