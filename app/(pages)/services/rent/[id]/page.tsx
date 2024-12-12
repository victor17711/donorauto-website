import SectionWrapper from "@/app/_components/SectionWrapper";
import {get} from "@/app/lib/utils/request";
import {CarItemResponse} from "@/app/types/cars";
import {Metadata} from "next";
import {domain, locale, seoMetaData, siteName, sizes, type} from "@/app/lib/seo/metadata";
import CarPage from "@/app/(pages)/services/rent/[id]/_components/CarPage";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export async function generateMetadata(context: { params: Promise<{ id: string }> }): Promise<Metadata> {
    let carDetails: CarItemResponse | undefined;
    const id = (await context.params).id;
    const response = await get(`/cars/${id}`);

    if (response.success) {
        carDetails = response.data;
    }

    if (!carDetails) {
        return seoMetaData?.rent;
    }

    const title = `${carDetails.brand} ${carDetails.model} ${carDetails.year}`;
    const description = `Chiria auto în Chișinău ${carDetails.brand} ${carDetails.model} ${carDetails.year} de la Donor Auto`;

    return {
        title: carDetails.meta_title ?? seoMetaData?.rent.title,
        description: carDetails.meta_description ?? seoMetaData?.rent.description,
        keywords: carDetails.meta_keywords ?? seoMetaData?.rent.keywords,
        openGraph: {
            title: carDetails.meta_title ?? title,
            description: carDetails.meta_description ?? description,
            url: `${domain}/services/rent/${carDetails.id}`,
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
            title: carDetails.meta_title ?? title,
            description: carDetails.meta_description ?? description,
            images: [`${domain}/project-logo.svg`],
        },
    };
}

export default async function Page(context: { params: Promise<{ id: string }> }) {
    const id = (await context.params).id;
    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper className="mt-10 mb-24">
                    <CarPage id={id}/>
                </SectionWrapper>
            </main>
            <Footer/>
        </>
    );
};