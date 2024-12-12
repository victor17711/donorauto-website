import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {BlogCardProps, BlogDetailsProps} from "@/app/types";
import {FiCalendar} from "react-icons/fi";
import {formatDate} from "@/app/lib/utils/formatDate";
import {Image} from "@nextui-org/image";
import {Button, Divider} from "@nextui-org/react";
import {Link} from "@nextui-org/link";
import {FaFacebookF} from "react-icons/fa";
import BlogCardsList from "@/app/(pages)/blog/_components/BlogCardsList";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Metadata} from "next";
import {get} from "@/app/lib/utils/request";
import {domain, locale, seoMetaData, siteName, sizes, type} from "@/app/lib/seo/metadata";
import {PostItemResponse} from "@/app/types/blog";
import {redirect} from "next/navigation";
import RootNavbar from "@/app/_components/Navbar";
import React from "react";
import Footer from "@/app/_components/Footer";

export async function generateMetadata(context: { params: Promise<{ id: string }> }): Promise<Metadata> {
    let post: PostItemResponse | undefined;
    const id = (await context.params).id;
    const response = await get(`/blog/${id}`);

    if (response.success) {
        post = response.data;
    }

    if (!post) {
        return seoMetaData?.blog;
    }

    const title = post.meta_title ?? `${post.title} | Donor Auto`;
    const description = post.meta_description ?? `${post.description.substring(0, 200)}`;
    const keywords = post?.tags?.join(',') ?? seoMetaData?.blog.keywords;

    return {
        title: title,
        description: description,
        keywords: keywords,
        openGraph: {
            locale,
            type,
            title,
            description,
            siteName,
            url: `${domain}/blog/${post.id}`,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: description,
                },
            ],
        },
        twitter: {
            title,
            description,
            card: "summary_large_image",
            images: [`${domain}/project-logo.svg`],
        },
    };
}

export default async function Page(context: { params: Promise<{ id: string }> }) {
    let post: BlogDetailsProps | undefined;
    const id = (await context.params).id;
    const response = await get(`/blog/${id}/`);
    if(response.success) {
        const item = response.data as PostItemResponse;
        post = {
            id: item.id,
            title: item.title,
            image: `${process.env.NEXT_PUBLIC_STORAGE_URL}/${item.image}`,
            description: item.description,
            tags: item.tags,
            createdAt: new Date(item.created_at),
        };
    }

    if (post === undefined) {
        redirect('/blog');
    }

    const recommendsPosts: BlogCardProps[] = [];
    const recommendsResponse = await get(`/blog/recommended/${id}/`);
    if(recommendsResponse.success) {
        recommendsResponse.data.forEach((item: PostItemResponse) => {
            recommendsPosts.push({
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
            <SectionWrapper className="mt-10">
                <HeaderWithBackground
                    background="bg-[url(/insurance-background.png)]"
                    subtitle={
                        <span className="flex gap-2 text-base text-white font-medium">
                <FiCalendar size={20} className="text-primary"/>
                            {formatDate(post.createdAt)}
               </span>
                    }
                >
                    {post.title}
                </HeaderWithBackground>
            </SectionWrapper>
            <SectionWrapper extended
                            className={`${plusJakartaSansFont.className} mt-[60px] flex flex-col gap-8 text-xl font-medium leading-relaxed`}>
                <Image
                    src={post.image}
                    alt={post.title}
                    className="w-full aspect-[3/1] object-cover rounded-default"
                />
                <div dangerouslySetInnerHTML={{ __html: post.description }}>
                </div>
                {/*<div*/}
                {/*    className="flex flex-col md:flex-row md:items-center gap-4 rounded-default py-6 px-10 bg-[#252525] text-[22px]">*/}
                {/*    <Image src="/quotes-icon-1.svg" alt="quotes" className="min-h-12 min-w-12 max-h-20 max-w-20"/>*/}
                {/*    {post.description}*/}
                {/*</div>*/}
                {/*<p>*/}
                {/*    {post.description}*/}
                {/*</p>*/}
                <Divider className="h-[1.5px] my-2"/>
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center justify-center gap-4 text-[36px] flex-wrap">
                        Tags:
                        {post.tags.map((tag) =>
                            <Button
                                key={tag.id}
                                radius="full"
                                as={Link}
                                href={`/blog/?tag=${tag.id}`}
                                className="bg-primary px-6 md:px-12 text-[26px]"
                            >
                                {tag.name}
                            </Button>
                        )}
                    </div>
                    <div className="flex gap-4">
                        <Button
                            isIconOnly
                            as={Link}
                            size="lg"
                            radius="full"
                            className="bg-primary text-white"
                            href={`https://www.facebook.com/sharer/sharer.php?u=${domain}/blog/${post.id}`}
                        >
                            <FaFacebookF size={22}/>
                        </Button>
                    </div>
                </div>
            </SectionWrapper>
            {
                recommendsPosts.length > 0 && (
                    <SectionWrapper className={`${plusJakartaSansFont.className} mt-36 mb-10`}>
                        <h3 className="font-medium text-[36px] md:ml-4 xl:ml-8 2xl:ml-14">
                            Vedeți și...
                        </h3>
                        <BlogCardsList items={recommendsPosts} className="mt-7"/>
                    </SectionWrapper>
                )
            }
            </main>
            <Footer/>
        </>
    );
};