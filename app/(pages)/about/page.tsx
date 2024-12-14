import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {Image} from "@nextui-org/image";
import PredHeader from "@/app/_components/PredHeader";
import {FaCheckCircle} from "react-icons/fa";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import Tabs from "@/app/(pages)/about/_components/tabs";
import Footer from "@/app/_components/Footer";
import RootNavbar from "@/app/_components/Navbar";

export const metadata: Metadata = seoMetaData?.about;

export default function Page() {

    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper className="mt-[40px] pb-[180px] overflow-hidden">
                    <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
                        Despre Noi
                    </HeaderWithBackground>
                    <div className="flex relative z-[5] md:gap-44 lg:gap-56 mt-[93px] flex-col md:flex-row">
                        <div className="">
                            <Image className="rounded-[150px] max-w-[330px] sm:max-w-[387px] sm:max-h-[532px]"
                                   src="/woman-in-a-car-1.jpg" alt="woman in a car"/>
                            <Image classNames={{wrapper: "absolute top-[207px] left-[190px] sm:left-[231px]"}}
                                   className="rounded-[100px] max-w-[234px] sm:max-w-[284px] sm:max-h-[391px]"
                                   src="/woman-in-a-car-2.jpg" alt="woman in a car"/>
                            <Image
                                classNames={{wrapper: "absolute top-[50px] left-[350px] sm:top-[80px] sm:left-[440px]"}}
                                className="min-w-[74px] min-h-[74px]" src="/prev-text-star.svg" alt="star"/>
                            <Image
                                classNames={{wrapper: "absolute top-[470px] sm:top-[550px] left-[50px] sm:left-[110px]"}}
                                className="min-w-[72px] min-h-[64px]" src="/star.svg" alt="star"/>
                        </div>
                        <div className="md:w-[48%] lg:pr-24 pt-20">
                            <PredHeader text={"DESPRE NOI"}/>
                            <H2 className="mt-6">
                                Servicii de cea mai înaltă calitate pentru tine și mașina ta.
                            </H2>
                            <p className={`${plusJakartaSansFont.className} font-medium mt-5 leading-relaxed`}>
                                Avem o experiență vastă, începând din anul 2008, compania noastră își creează o
                                imagine pozitivă, satisfăcând toate dorințele clienților noștri: servicii de calitate,
                                prețuri accesibile,
                                intervenție rapidă pe care o oferim zi și noapte.
                            </p>
                            <ul className="mt-10 leading-[40px] font-medium ml-2">
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle className="text-primary min-w-5 min-h-5"/>
                                    Oferim o gamă largă de opțiuni de închiriere auto pentru a satisface nevoile dvs. de
                                    transport – Închiriere auto cu Donor Auto
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle className="text-primary min-w-5 min-h-5"/>
                                    Închirierea unei mașini cu Donor Auto este convenabilă și ușoară – Oferim opțiuni de
                                    închiriere pe termen scurt, zilnic, săptămânal sau lunar
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle className="text-primary min-w-5 min-h-5"/>
                                    Asigurăm siguranța și economia combustibilului pentru toate mașinile noastre de
                                    închiriat – Asigurare, garanție
                                </li>
                            </ul>
                        </div>
                    </div>
                </SectionWrapper>
                <Tabs/>
            </main>
            <Footer/>
        </>
    );
};