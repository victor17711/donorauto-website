'use client'

import {Image} from "@nextui-org/image";
import {HiOutlineArrowRight, HiOutlinePhone} from "react-icons/hi";
import {MdOutlineEmail} from "react-icons/md";
import {Button, Input} from "@nextui-org/react";
import {FaFacebookF, FaInstagram} from "react-icons/fa";
import {Link} from "@nextui-org/link";
import {carServiceLink, carWashLink, cookiesLink, termsLink} from "@/app/lib/links";
import {useState} from "react";
import {post} from "@/app/lib/utils/request";

const linkColumns = [
    {
        title: "Link-urile utile",
        links: {
            "Servicii": "/services",
            "Regiuni": "/regions",
            "Abonamente": "/subscriptions",
            "Magazin": "/shop",
            "Blog": "/blog",
        }
    },
    {
        title: "Servicii oferite",
        links: {
            "Chirie auto": "/services/rent",
            "Evacuator": "/services/car-evacuation",
            "Service auto": carServiceLink,
            "Spălătorie auto": carWashLink,
            "Asigurare": "/services/insurance",
        }
    },
    {
        title: "Informaţii",
        links: {
            "Despre Noi": "/about",
            "Contacte": "/contacts",
            "Termeni şi condiţii": termsLink,
            "Politica Cookie": cookiesLink,
            "Cariere": "/services/careers"
        }
    }
]

export default function Footer() {
    const [email, setEmail] = useState<string>()
    const SubscriptionNews = () => {
        if (!email) {
            alert('Introduce-ți email-ul')
            return;
        }

        const formData = new FormData();
        formData.append('email', email);

        post('/newsletter', formData)
            .then((response) => {
                if(response.success) {
                    setEmail('');
                } else {
                    alert('Eroare la trimiterea formei');
                }
            })
    }

    return (
        <footer className="h-[420px] pt-16 flex flex-col justify-between">
            <div className="flex flex-col md:flex-row gap-10 xl:gap-20 px-3 md:px-5 xl:px-20 2xl:px28">
                {/*-------------Column 1---------------*/}
                <div className="flex flex-col gap-6 md:w-[25%]">
                    <Image
                        className="object-contain"
                        height={55}
                        fetchPriority="high"
                        src={"/project-logo.svg"}
                        alt="project logo"
                    />
                    <a href="https://www.google.com/localservices/prolist?g2lbs=AOHF13nvNMGHIHZ644pG4uYLP6a_D3QJoaRYADMjA0sA_cDISEgWfyMAY91qlBinfXx4LLVwZV2Y&hl=ru-MD&gl=md&cs=1&ssta=1&q=donor%20auto&oq=donor%20auto&slp=MgBSAggCYAB6zgFDZ3BrYjI1dmNpQmhkWFJ2U0tDTGc3dVdyNENBQ0ZvVUVBQVFBUmdBR0FFaUNtUnZibTl5SUdGMWRHLVNBUWhqWVhKZmQyRnphSm9CSkVOb1pFUlRWV2hPVFVjNWJsTXdWa3BSTUVadVUxVlNOV1ZGY0hsak0xSkNVbEpCUXFvQk1oQUJNaDRRQVNJYUFRZzhOdFg0M1BwZ3RtX0c3cVd0QnB2VExfUy13UXdqUkE0eURoQUNJZ3BrYjI1dmNpQmhkWFJ2LWdFRUNBQVFNQZIBHgoNL2cvMTFoNW1xMWtmMAoNL2cvMTFoMDh0cjNmbQ%3D%3D&src=2&spp=Cg0vZy8xMWg1bXExa2YwOqgBV2hRUUFCQUJHQUFZQVNJS1pHOXViM0lnWVhWMGI1SUJDR05oY2w5M1lYTm9tZ0VrUTJoa1JGTlZhRTVOUnpsdVV6QldTbEV3Um01VFZWSTFaVVZ3ZVdNelVrSlNVa0ZDcWdFeUVBRXlIaEFCSWhvQkNEdzIxZmpjLW1DMmI4YnVwYTBHbTlNdjlMN0JEQ05FRGpJT0VBSWlDbVJ2Ym05eUlHRjFkRzg9&serdesk=1&lrlstt=1733151911146&ved=2ahUKEwj70Iv7rYmKAxVXh_0HHXLuA4cQvS56BAgmEAE&scp=ChlnY2lkOmF1dG9fdHVuZV91cF9zZXJ2aWNlElISEgmhabcoNnzJQBE83UlXMNbRNyIk0KDRi9GI0LrQsNC90L7QstC60LAsINCa0LjRiNC40L3RkdCyKhQN0sEFHBUSlycRHVELDxwlvbM2ETABGgpkb25vciBhdXRvIgpkb25vciBhdXRvKhTQkNCy0YLQvtGC0Y7QvdC40L3Qsw%3D%3D"
                       target="_blank">
                        Strada Petru Rareș 77/1, Chișinău
                    </a>
                    <div className="flex gap-2 items-center mt-5">
                        <HiOutlinePhone className="min-h-[20px] min-w-[20px]"/>
                        <a href="tel:+373 206-214-2298">
                            +373 206-214-2298
                        </a>
                    </div>
                    <div className="flex items-center gap-2">
                        <MdOutlineEmail className="min-h-[20px] min-w-[20px]"/>
                        <a href="mailto:support@donorauto.md">
                            support@donorauto.md
                        </a>
                    </div>
                </div>
                <div
                    className="grid gap-y-8 gap-x-4 md:gap-x-10 2xl:gap-x-20 text-white"
                    style={{
                        gridTemplateColumns: `repeat(${linkColumns.length}, minmax(0, 1fr))`
                    }}
                >
                    {linkColumns.map(({title}) =>
                        <p key={title} className="text-base sm:text-lg font-medium">
                            {title}
                        </p>
                            )}
                    {linkColumns.map(({title, links}) =>
                        <ul key={title} className="flex flex-col gap-3 text-white">
                            {Object.entries(links).map(([key, value]) =>
                                <li key={key}>
                                    <Link
                                        className="text-white text-sm sm:text-base"
                                        href={value}
                                        target={value.startsWith("http") ? "_blank" : "_self"}
                                    >
                                        {key}
                                    </Link>
                                </li>
                            )}
                        </ul>
                    )}
                </div>
                {/*-------------Column *---------------*/}
                <div className="flex flex-col gap-4">
                    <p className="text-lg font-medium">
                        Abonează-te la noutățile <br/> Noastre!
                    </p>
                    <Input
                        aria-label="email adress"
                        placeholder="Email Address"
                        classNames={{
                            inputWrapper: "px-2 bg-white",
                            input: [
                                "bg-white",
                                "placeholder:text-base placeholder:text-[#AAAA] placeholder:font-normal",
                                "px-2"
                            ],
                        }}
                        radius="full"
                        size="lg"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        endContent={
                            <Button className="bg-secondary" radius="full" isIconOnly onClick={SubscriptionNews}>
                                <HiOutlineArrowRight size={20}/>
                            </Button>
                        }
                    />
                    <p className="text-lg font-medium mt-4">
                        Abonează-te
                    </p>
                    <div className="flex gap-1">
                        {/*<Button*/}
                        {/*    as={Link}*/}
                        {/*    isIconOnly*/}
                        {/*    variant="light"*/}
                        {/*    radius="full"*/}
                        {/*    className="text-secondary"*/}
                        {/*    color="danger"*/}
                        {/*    href="#"*/}
                        {/*>*/}
                        {/*  <FaLinkedinIn size={22}/>*/}
                        {/*</Button>*/}
                        <Button
                            as={Link}
                            isIconOnly
                            variant="light"
                            radius="full"
                            className="text-secondary"
                            color="danger"
                            href="https://www.facebook.com/donorauto.md"
                        >
                            <FaFacebookF size={22}/>
                        </Button>
                        <Button
                            as={Link}
                            isIconOnly
                            variant="light"
                            radius="full"
                            className="text-secondary"
                            color="danger"
                            href="https://www.instagram.com/donorauto_md_oficial/"
                        >
                            <FaInstagram size={22}/>
                        </Button>
                    </div>
                </div>
            </div>
            <div
                className="bg-[#0B090A] mt-8 text-[10px] sm:text-xs md:text-base w-full min-h-[50px] gap-2 flex justify-between items-center px-3 md:px-5 xl:px-20 2xl:px28 text-[#AAAAAA]">
                <p>
                    2024 © Megasimetric SRL – All rights reserved
                </p>
                <Link target="_blank" className="text-[#AAAAAA] text-[10px] sm:text-xs md:text-base"
                      href="https://barvyagency.com">
                    Powered by Barvy Agency
                </Link>
            </div>
        </footer>
    );
};