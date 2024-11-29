import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {BlogCardProps} from "@/app/types";
import {nanoid} from "nanoid";
import BlogCardsList from "@/app/(pages)/blog/_components/BlogCardsList";
import {blogsArr} from "@/app/lib/constants";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData?.blog;

// Multiplying the blogs array thrice
const blogsArrFill: BlogCardProps[] = Array(3)
    .fill(blogsArr)
    .flat()
    .map(item => ({...item, id: nanoid()}));

export default async function Page() {

 return (
  <SectionWrapper className="mt-10 mb-36">
    <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
      Blog
    </HeaderWithBackground>
    <BlogCardsList items={blogsArrFill} className="mt-16 md:mt-28 "/>
  </SectionWrapper>
 );
};