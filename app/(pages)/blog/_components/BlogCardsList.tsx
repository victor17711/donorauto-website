import {JSX} from "react";
import type {BlogCard as BlogCardType} from "@/app/types";
import BlogCard from "@/app/(pages)/blog/_components/BlogCard";


type DivProps = JSX.IntrinsicElements["div"];
interface Props extends DivProps{
  items: BlogCardType[]
}

export default async function BlogCardsList({items, className, ...props}: Props) {

 return (
     <div
         className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 xl:gap-14 ${className}`}
         {...props}
     >
       {items.map(blog =>
           <BlogCard key={blog.id} item={blog}/>
       )}
     </div>
 );
};