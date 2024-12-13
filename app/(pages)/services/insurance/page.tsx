import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import CarServiceCards from "@/app/_components/CarServiceCards";
import {Image} from "@nextui-org/image";
import TestimonialsSection from "@/app/_components/TestimonialsSection";
import {Metadata} from "next";
import {insurancesArr, reviewsArr, section2Cards} from "@/app/(pages)/services/insurance/const";
import {seoMetaData} from "@/app/lib/seo/metadata";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export const metadata: Metadata = seoMetaData?.insurance;

export default async function Page() {

    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper extended className="mt-[68px] overflow-hidden">
                    <H2 className="text-center md:px-30%">
                        Aici puteți comanda orice tip de Asigurare
                    </H2>
                    <CarServiceCards items={insurancesArr} className="mt-[68px] mb-[130px]"/>
                </SectionWrapper>
                <SectionWrapper extended className="flex flex-col md:flex-row gap-[25px] justify-center">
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
                <TestimonialsSection reviews={reviewsArr}/>
            </main>
            <Footer/>
        </>
    );
};