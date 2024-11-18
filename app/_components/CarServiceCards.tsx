import {JSX} from "react";
import Ellipse from "@/app/_components/Ellipse";
import {Link} from "@nextui-org/link";

export type ServiceCardsType = {
  image: string,
  title: string,
  text: string,
  width: string,
  href: string,
  titleClass?: string
}

type DivProps = JSX.IntrinsicElements["div"];
interface Props extends DivProps {
  items: ServiceCardsType[]
}

export default function CarServiceCards({className, items, ...props}: Props) {

  return (
      <div className={`flex flex-wrap relative gap-x-[4%] gap-y-[15px] md:gap-y-[30px] lg:gap-y-[50px] justify-between ${className}`} {...props}>
        {items.map((item, index) =>
            <Link
                key={index}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : "_self"}
                className={`flex flex-col justify-end px-4 py-7 gap-3 text-white relative rounded-default cursor-pointer ${item.image} ${item.width} bg-center h-[320px] bg-cover duration-200 transition-opacity hover:opacity-85`}
            >
              <p className={`relative z-10 text-4xl font-semibold opacity-60 ${item.titleClass || "xl:text-[57px]"}`}>
                {item.title}
              </p>
              <p className="relative z-10 text-lg lg:text-xl font-medium">
                {item.text}
              </p>
              <div className="absolute top-0 left-0 w-full h-full bg-cover bg-gradient-to-t from-black to-black/0 opacity-60"></div>
            </Link>
        )}
        <Ellipse className="bottom-[-60px] right-[-60px] overflow-hidden" size={100} rotate={30} transparent/>
      </div>
  );
};