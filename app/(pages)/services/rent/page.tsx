import RentPage from "@/app/(pages)/services/rent/_components/RentPage";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData?.rent;

export default async function Page() {

    return (
        <RentPage/>
    );
};