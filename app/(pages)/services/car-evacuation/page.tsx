import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {Image} from "@nextui-org/image";
import {Button} from "@nextui-org/react";
import {RxArrowTopRight} from "react-icons/rx";
import {FiPhoneCall} from "react-icons/fi";
import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {FaCheckCircle} from "react-icons/fa";
import FaqAccordion from "@/app/(pages)/services/car-evacuation/_components/FaqAccordion";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import {FAQ, tariffs} from "@/app/(pages)/services/car-evacuation/const";
import Footer from "@/app/_components/Footer";
import RootNavbar from "@/app/_components/Navbar";

export const metadata: Metadata = seoMetaData?.evacuation;

export default async function Page() {
    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper className="mt-10">
                    <HeaderWithBackground background="bg-[url(/evacuator-background.png)]">
                        Tractari AUTO 24 din 24 în toată Moldova!
                    </HeaderWithBackground>
                    <div className="flex flex-col md:flex-row gap-8 mt-14 items-start">
                        <div
                            className="flex flex-col items-center justify-center rounded-default bg-[#252525] p-4 sm:p-6 md:p-8 gap-6 md:min-w-[35%] text-center md:sticky md:top-[90px]">
                            <Image src="/communication.svg" alt="communication"/>
                            <p className="font-semibold text-[34px]">
                                Ai nevoie de ajutor ?
                            </p>
                            <p className={`${plusJakartaSansFont.className}`}>
                                DonorAuto oferă o gamă completă de servicii de cea mai bună calitate. Indiferent de
                                locație,
                                oră
                                sau condiții meteo vom răspunde apelurilor dumneavoastră și vom interveni în cel mai
                                scurt
                                timp
                                posibil.
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                                <Button
                                    radius="full"
                                    className="bg-primary text-base lg:text-[24px]"
                                    endContent={<RxArrowTopRight/>}
                                >
                                    Contactează
                                </Button>
                                <span>sau</span>
                                <Button
                                    radius="full"
                                    className="bg-primary"
                                    isIconOnly
                                >
                                    <FiPhoneCall size={24}/>
                                </Button>
                            </div>
                        </div>
                        <div className="max-w-full flex flex-col gap-8">
                            <div
                                className="rounded-default h-[440px] bg-primary flex items-center justify-center bg-no-repeat bg-cover bg-[url(/evacuation-car-rectangles-bg.png)] w-full">
                                <Image radius="none" src="/car-evacuation.png" alt="evacuation car"
                                       className="max-h-[440px] mt-16"/>
                            </div>
                            <div className="flex flex-col gap-4 mt-5">
                                <PredHeader text={"INFORMAȚIE GENERALĂ"}/>
                                <H2>
                                    Aflați despre serviciul nostru auto
                                </H2>
                                <p className={`${plusJakartaSansFont.className} font-medium`}>
                                    Atunci cand ai probleme cu masina în Fălești - fie ca este o defectiune, fie ca este
                                    un
                                    accident rutier, timpul este esential. Stim ca ai nevoie de o solutie prompta si
                                    eficienta,
                                    din partea unui specialist. Donorauto.md este disponibil la orice ora, in orice zi a
                                    saptamanii – exact atunci cand ai tu nevoie de el.
                                </p>
                                <ul className="leading-[40px] font-medium ml-2">
                                    <li className="flex gap-3 items-center">
                                        <FaCheckCircle size={20} className="text-primary"/>
                                        24/7 Roadside Assistance
                                    </li>
                                    <li className="flex gap-3 items-center">
                                        <FaCheckCircle size={20} className="text-primary"/>
                                        Free Cancellation & Return
                                    </li>
                                    <li className="flex gap-3 items-center">
                                        <FaCheckCircle size={20} className="text-primary"/>
                                        Rent Now Pay When You Arrive
                                    </li>
                                </ul>
                            </div>
                            <div className="flex flex-col gap-6">
                                <PredHeader text={"TARIFE"}/>
                                <div
                                    className={`${plusJakartaSansFont.className} grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`}>
                                    {tariffs.map(item =>
                                            <div
                                                key={item.title}
                                                className="rounded-default bg-[#252525] p-6 flex flex-col items-center gap-3"
                                            >
                                                <Image src={item.icon} alt={item.title} radius="none"/>
                                                <p className={`font-semibold text-xl`}>
                                                    {item.title}
                                                </p>
                                                <span>
                   de la
                   <span className="text-[#FF0000] ml-1">{item.price} lei</span>
                 </span>
                                            </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex flex-col gap-8">
                                <PredHeader text="Serviciile Oferite"/>
                                <FaqAccordion questions={FAQ}/>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </main>
            <Footer/>
        </>
    );
};