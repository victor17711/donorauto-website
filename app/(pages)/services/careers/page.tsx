import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {Button} from "@nextui-org/react";
import ApplicationsList from "@/app/(pages)/services/careers/_components/ApplicationsList";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import {JobsItemResponse} from "@/app/types/careers";
import {get} from "@/app/lib/utils/request";
import Link from "next/link";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export const metadata: Metadata = seoMetaData?.careers;

export default async function Page() {
    const response = await get('/careers/jobs');
    const jobs: JobsItemResponse[] = [];
    if (response.success) {
        response.data.forEach((job: JobsItemResponse) => {
            jobs.push(job);
        })
    }

    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper className="mt-16 mb-8">
                    <H2 className="text-center">
                        Cariera ta la Donor Auto
                    </H2>
                    <div
                        className="rounded-default relative flex justify-end items-center p-4 sm:p-6 md:p-8 bg-primary bg-[url(/careers-background.png)] bg-no-repeat min-h-[360px] mt-20">
                        <div className="absolute left-0 top-0 z-10 h-full w-full bg-black/60 lg:bg-transparent"></div>
                        <div
                            className={`${plusJakartaSansFont.className} relative z-20 flex flex-col gap-3 max-w-[460px]`}>
                            <h3 className={`font-semibold text-[32px]`}>
                                Crează o carieră de succes impreună cu Donor Auto !
                            </h3>
                            <p className="w-[70%]">
                                Aplică la job-urile vacante sau sună-ne chiar acum si fă parte din familia noastră !
                            </p>
                            <Link href="tel:060960960">
                                <Button
                                    radius="full"
                                    className="bg-white text-primary self-start px-10 font-semibold"
                                >
                                    060 960 960
                                </Button>
                            </Link>
                        </div>
                    </div>
                    <ApplicationsList className="mt-10" applications={jobs}/>
                </SectionWrapper>
            </main>
            <Footer/>
        </>
    );
};