"use client"

import {type BlogCardProps} from "@/app/types";
import {Image} from "@nextui-org/image";
import {FiCalendar} from "react-icons/fi";
import {formatDate} from "@/app/lib/utils/formatDate";
import {RxArrowTopRight} from "react-icons/rx";
import {Link, LinkProps} from "@nextui-org/link";

interface Props extends LinkProps {
  item: BlogCardProps
}

export default function BlogCard({item, className, ...props}: Props) {
 
 return (
  <Link
      href={`/blog/${item.id}`}
      className={`w-full flex flex-col text-white items-start rounded-default hover:opacity-80 transition-all duration-200 ${className}`}
      {...props}
  >
   <Image
       src={item.image}
       alt={item.title}
       className="rounded-default aspect-[3/2] object-cover"
   />
   <span className="flex gap-1 text-[#C9C9C9] font-medium mt-6">
    <FiCalendar size={20} />
    {formatDate(item.createdAt)}
   </span>
   <p className="font-semibold text-xl mt-4">
    {item.title}
   </p>
   <span className="font-semibold text-xl text-primary flex gap-3 items-center mt-8">
    Citește mai mult
    <span className="rounded-full w-5 h-5 bg-primary flex items-center justify-center">
     <RxArrowTopRight size={14} className="text-white"/>
    </span>
   </span>
  </Link>
 );
};