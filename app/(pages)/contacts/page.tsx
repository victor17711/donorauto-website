import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {HiOutlinePhone} from "react-icons/hi";
import {MdOutlineEmail} from "react-icons/md";
import {IoLocationOutline} from "react-icons/io5";
import {Button} from "@nextui-org/react";
import {FaFacebookF, FaInstagram} from "react-icons/fa";
import React from "react";
import {Link} from "@nextui-org/link";
import ContactsForm from "@/app/_components/ContactsForm";
import {Image} from "@nextui-org/image";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import RootNavbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export const metadata: Metadata = seoMetaData?.contacts;


const contactIcons = [
    {
        link: 'https://www.facebook.com/donorauto.md',
        icon: FaFacebookF
    },
    {
        link: 'https://www.instagram.com/donorauto_md_oficial/',
        icon: FaInstagram
    },
]

export default function Page() {

    return (
        <>
            <RootNavbar/>
            <main>
                <SectionWrapper className="mt-10 flex flex-col gap-[95px]">
                    <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
                        Contacte
                    </HeaderWithBackground>
                    <div
                        className="relative rounded-default sm:rounded-[60px] p-3 sm:p-6 md:p-10 bg-[#191919] flex gap-8 md:gap-12 xl:gap-16 flex-col md:flex-row">
                        <div
                            className="relative rounded-default bg-black p-5 md:p-8 flex flex-col md:w-[40%] overflow-hidden">
                            <h3 className="font-semibold text-[34px]">
                                Informații de contact
                            </h3>
                            <p className="text-[#CBCBCB] mt-3">
                                Lasa intrebarea ta aici!
                            </p>
                            <div className="font-medium ml-4 text-[18px]">
                                <Link className="flex items-center gap-3 mt-12 sm:mt-24 "
                                      href="tel:+373 960 960"
                                      target="_blank">
                                    <HiOutlinePhone size={26}/>
                                    +373 960 960
                                </Link>
                                <Link className="flex items-center gap-3 mt-8 sm:mt-16"
                                      href="mailto:contact@donoauto.md"
                                      target="_blank">
                                    <MdOutlineEmail size={26}/>
                                    contact@donoauto.md
                                </Link>
                                <Link className="flex items-center gap-3 mt-8 sm:mt-16"
                                      href="https://www.google.com/localservices/prolist?g2lbs=AOHF13nvNMGHIHZ644pG4uYLP6a_D3QJoaRYADMjA0sA_cDISEgWfyMAY91qlBinfXx4LLVwZV2Y&hl=ru-MD&gl=md&cs=1&ssta=1&q=donor%20auto&oq=donor%20auto&slp=MgBSAggCYAB6zgFDZ3BrYjI1dmNpQmhkWFJ2U0tDTGc3dVdyNENBQ0ZvVUVBQVFBUmdBR0FFaUNtUnZibTl5SUdGMWRHLVNBUWhqWVhKZmQyRnphSm9CSkVOb1pFUlRWV2hPVFVjNWJsTXdWa3BSTUVadVUxVlNOV1ZGY0hsak0xSkNVbEpCUXFvQk1oQUJNaDRRQVNJYUFRZzhOdFg0M1BwZ3RtX0c3cVd0QnB2VExfUy13UXdqUkE0eURoQUNJZ3BrYjI1dmNpQmhkWFJ2LWdFRUNBQVFNQZIBHgoNL2cvMTFoNW1xMWtmMAoNL2cvMTFoMDh0cjNmbQ%3D%3D&src=2&spp=Cg0vZy8xMWg1bXExa2YwOqgBV2hRUUFCQUJHQUFZQVNJS1pHOXViM0lnWVhWMGI1SUJDR05oY2w5M1lYTm9tZ0VrUTJoa1JGTlZhRTVOUnpsdVV6QldTbEV3Um01VFZWSTFaVVZ3ZVdNelVrSlNVa0ZDcWdFeUVBRXlIaEFCSWhvQkNEdzIxZmpjLW1DMmI4YnVwYTBHbTlNdjlMN0JEQ05FRGpJT0VBSWlDbVJ2Ym05eUlHRjFkRzg9&serdesk=1&lrlstt=1733151911146&ved=2ahUKEwj70Iv7rYmKAxVXh_0HHXLuA4cQvS56BAgmEAE&scp=ChlnY2lkOmF1dG9fdHVuZV91cF9zZXJ2aWNlElISEgmhabcoNnzJQBE83UlXMNbRNyIk0KDRi9GI0LrQsNC90L7QstC60LAsINCa0LjRiNC40L3RkdCyKhQN0sEFHBUSlycRHVELDxwlvbM2ETABGgpkb25vciBhdXRvIgpkb25vciBhdXRvKhTQkNCy0YLQvtGC0Y7QvdC40L3Qsw%3D%3D"
                                      target="_blank">
                                    <IoLocationOutline size={26}/>
                                    Str. Petru Rareș 77/1, Chișinău
                                </Link>
                            </div>
                            <div className="flex gap-2 mt-12 sm:mt-24">
                                {contactIcons.map((item) =>
                                    <Button
                                        key={item.link}
                                        as={Link}
                                        href={item.link}
                                        isIconOnly
                                        radius="full"
                                        size="sm"
                                        className="border-2 text-white border-white bg-transparent p-0"
                                    >
                                        {React.createElement(item.icon, {className: "h-4 w-4"})}
                                    </Button>
                                )}
                            </div>
                            <div
                                className="w-[156px] h-[156px] rounded-full bg-[#D9D9D9]/30 sm:bg-[#D9D9D9]/40 absolute bottom-[-20px] right-[-20px] z-20"></div>
                            <div
                                className="w-[103px] h-[103px] rounded-full bg-[#D9D9D9]/30 sm:bg-[#D9D9D9]/40 absolute bottom-[88px] right-[25px] z-20"></div>
                        </div>
                        <ContactsForm className="md:w-1/2 mt-4 relative z-20"/>
                        <Image classNames={{wrapper: "absolute bottom-3 right-12 opacity-40 md:opacity-100"}}
                               radius="none"
                               src="/paper-plane.svg" alt="paper plane"/>
                    </div>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d636.2979977727744!2d28.84064992023174!3d47.038627364653436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97dbe07207dab%3A0x947e8e4caef6ebdf!2sDonorAuto%20-%20CarWash%2024%2F24!5e0!3m2!1sru!2sro!4v1731240004796!5m2!1sru!2sro"
                        width="100%" height="520px" className="rounded-default mb-16" allowFullScreen loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"></iframe>
                </SectionWrapper>
            </main>
            <Footer/>
        </>
    );
};