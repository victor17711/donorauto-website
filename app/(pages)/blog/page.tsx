import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {BlogCardProps} from "@/app/types";
import BlogCardsList from "@/app/(pages)/blog/_components/BlogCardsList";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import {get} from "@/app/lib/utils/request";
import {PostItemResponse} from "@/app/types/blog";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export const metadata: Metadata = seoMetaData?.blog;

export default async function Page(context: { searchParams: Promise<{ tag: string }> }) {
    const tag = (await context.searchParams).tag;
    const response = await get(`/blog/?tag=${tag ?? ''}`);
    const posts: BlogCardProps[] = [];
    if (response.success) {
        response.data.forEach((item: PostItemResponse) => {
            posts.push({
                id: item.id,
                title: item.title,
                image: `${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.image}`,
                createdAt: new Date(item.created_at),
            });
        });
    }

    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper className="mt-10 mb-36">
                    <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
                        Blog
                    </HeaderWithBackground>
                    <BlogCardsList items={posts} className="mt-16 md:mt-28 "/>
                </SectionWrapper>
            </main>
            <Footer/>
        </>
    );
};