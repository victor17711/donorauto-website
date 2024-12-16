import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {Image} from "@nextui-org/image";
import {Divider} from "@nextui-org/react";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import RegionsSection from "@/app/_components/RegionsSection";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import {get} from "@/app/lib/utils/request";
import {SubscriptionItemResponse} from "@/app/types/subscription";
import RootNavbar from "@/app/_components/Navbar";
import React from "react";
import Footer from "@/app/_components/Footer";
import ModalForm from "@/app/(pages)/subscriptions/_componenets/ModalButtonForm";
import ModalButtonForm from "@/app/(pages)/subscriptions/_componenets/ModalButtonForm";

export const metadata: Metadata = seoMetaData?.subscription;

const section2Cards = [
    {
        icon: "/icon-heart.svg",
        title: "Confort și Flexibilitate",
        text: "Beneficiați de confort maxim și flexibilitate în alegerea serviciilor noastre de abonament."
    },
    {
        icon: "/icon-shield.svg",
        title: "Siguranță Garantată",
        text: "Toate abonamentele includ măsuri suplimentare de siguranță pentru a vă oferi liniște sufletească."
    },
    {
        icon: "/icon-money.svg",
        title: "Economii Inteligente",
        text: "Abonamentele noastre sunt concepute pentru a vă ajuta să economisiți fără a face compromisuri la calitate."
    },
];

export default async function Page() {
    const response = await get('/subscriptions/');
    const subscriptions: SubscriptionItemResponse[] = [];
    if (response.success) {
        response.data.subscriptions.forEach((subscription: SubscriptionItemResponse) => {
            subscriptions.push({
                ...subscription,
                price: parseInt(subscription.price).toString(),
                image: `${process.env.NEXT_PUBLIC_STORAGE_URL}/${subscription.image}`,
            });
        })
    }

    return (
        <>
            <RootNavbar/>
            <main>
            <SectionWrapper>
                <HeaderWithBackground
                    background="bg-[url(/insurance-background.png)]"
                >
                    Abonamente
                </HeaderWithBackground>
                {
                    subscriptions.map((subscription) =>
                        (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-8"
                                 key={subscription.id}>
                                <Image
                                    className="rounded-default aspect-[14/11] object-cover"
                                    alt="car image"
                                    src={subscription.image}
                                />
                                <div
                                    className="rounded-default px-9 py-7 flex flex-col justify-between gap-6 bg-[#252525] font-medium">
                                    <div className="flex flex-col">
                                        <p className="text-[40px] md:text-[60px]">
                                            {subscription.price} MDL
                                        </p>
                                        <Divider className="bg-white/30"/>
                                        <p className="text-[28px] md:text-[36px] mt-4">
                                            {subscription.name}
                                        </p>
                                        <div className={`${plusJakartaSansFont.className} mt-4 text-xl leading-relaxed`} dangerouslySetInnerHTML={{ __html: subscription.description}}>
                                        </div>
                                    </div>
                                    <ModalButtonForm id={subscription.id}/>
                                </div>
                            </div>
                        )
                    )
                }
            </SectionWrapper>
            <SectionWrapper extended className="flex flex-col md:flex-row gap-[25px] justify-center mt-[90px]">
                {section2Cards.map(({icon, text, title}, index) =>
                    <div key={index}
                         className="flex flex-col items-center justify-center p-[30px] xl:p-[60px] bg-white rounded-default md:w-[32%]">
                        <div
                            className="flex items-center justify-center bg-primary rounded-full w-[90px] h-[90px] shadow-[4px_10px_30px] shadow-primary/50">
                            <Image src={icon} alt="heart icon" radius="none" className="w-[48px] h-[48px]"/>
                        </div>
                        <h4 className="font-medium text-xl text-black mt-[30px]">
                            {title}
                        </h4>
                        <p className="text-[#808080] mt-[20px] text-center leading-[26px]">
                            {text}
                        </p>
                    </div>
                )}
            </SectionWrapper>
            <RegionsSection className="mb-28"/>
            </main>
            <Footer/>
        </>
    );
};