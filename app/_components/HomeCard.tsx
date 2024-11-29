import {Image} from "@nextui-org/image";
import {Button} from "@nextui-org/react";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Link} from "@nextui-org/link";

interface Props {
    image: string,
    imageAlt: string,
    text: string,
    buttonText: string,
    buttonLink: string,
    extended?: boolean
}

export default async function HomeCard({image, imageAlt, buttonText, text, extended, buttonLink}: Props) {

    return (
        <div className={`${plusJakartaSansFont.className} p-6 gap-[18px] flex max-w-full sm:max-w-[48%] relative z-10
      ${extended ? "lg:max-w-[41%] bg-[url('/rectangles-background-1.svg')] md:pr-28 lg:pr-36 xl:44 2xl:pr-56" : "lg:max-w-[27%] bg-[url('/rectangles-background.svg')]"} w-full 
      flex-col justify-between items-start bg-primary rounded-default bg-no-repeat`}
        >
            <Image radius="none" src={image} alt={imageAlt}/>
            <div className="flex flex-col justify-between items-start gap-5">
                <p className={"text-3xl text-white font-semibold"}>
                    {text}
                </p>
                <Link href={buttonLink}>
                    <Button
                        radius="full"
                        className="bg-white text-primary font-semibold"
                    >
                        {buttonText}
                    </Button>
                </Link>
            </div>
        </div>
    );
};