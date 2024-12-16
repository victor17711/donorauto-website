import RentPage from "@/app/(pages)/services/rent/_components/RentPage";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export const metadata: Metadata = seoMetaData?.rent;

export default async function Page() {

    return (
        <>
            <RootNavbar/>
            <main className="min-h-[50vh] flex flex-col">
                <RentPage/>
            </main>
            <Footer/>
        </>
    );
};