import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {HiOutlinePhone} from "react-icons/hi";
import {MdOutlineEmail} from "react-icons/md";
import {IoLocationOutline} from "react-icons/io5";
import {Button} from "@nextui-org/react";
import {FaFacebookF, FaInstagram, FaLinkedinIn} from "react-icons/fa";
import React from "react";
import {FaXTwitter} from "react-icons/fa6";
import {Link} from "@nextui-org/link";
import ContactsForm from "@/app/_components/ContactsForm";
import {Image} from "@nextui-org/image";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData?.contacts;


const contactIcons = [
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram
]

export default function Page() {

  return (
      <SectionWrapper className="mt-10 flex flex-col gap-[95px]">
        <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
          Contacte
        </HeaderWithBackground>
        <div
            className="relative rounded-[60px] p-6 md:p-10 bg-[#191919] flex gap-8 md:gap-12 xl:gap-16 flex-col md:flex-row">
          <div className="relative rounded-default bg-black p-5 md:p-8 flex flex-col md:w-[40%] overflow-hidden">
            <h3 className="font-semibold text-[34px]">
              Informații de contact
            </h3>
            <p className="text-[#CBCBCB] mt-3">
              Say something to start a live chat!
            </p>
            <div className="font-medium ml-4 text-[18px]">
              <div className="flex items-center gap-3 mt-24 ">
                <HiOutlinePhone size={26}/>
                0206-214-2298
              </div>
              <div className="flex items-center gap-3 mt-16">
                <MdOutlineEmail size={26}/>
                support@donorauto.md
              </div>
              <div className="flex items-center gap-3 mt-16">
                <IoLocationOutline size={26}/>
                Str. Petru Rareș 77/1, Chișinău
              </div>
            </div>
            <div className="flex gap-2 mt-24">
              {contactIcons.map((Icon, index) =>
                  <Button
                      key={index}
                      as={Link}
                      href="#"
                      isIconOnly
                      radius="full"
                      size="sm"
                      className="border-2 text-white border-white bg-transparent p-0"
                  >
                    {React.createElement(Icon, {className: "h-4 w-4"})}
                  </Button>
              )}
            </div>
            <div
                className="w-[156px] h-[156px] rounded-full bg-[#D9D9D9]/40 absolute bottom-[-20px] right-[-20px] z-20"></div>
            <div
                className="w-[103px] h-[103px] rounded-full bg-[#D9D9D9]/40 absolute bottom-[88px] right-[25px] z-20"></div>
          </div>
          <ContactsForm className="md:w-1/2 mt-4 relative z-20"/>
          <Image classNames={{wrapper: "absolute bottom-3 right-12 opacity-40 md:opacity-100"}} radius="none"
                 src="/paper-plane.svg" alt="paper plane"/>
        </div>
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d636.2979977727744!2d28.84064992023174!3d47.038627364653436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97dbe07207dab%3A0x947e8e4caef6ebdf!2sDonorAuto%20-%20CarWash%2024%2F24!5e0!3m2!1sru!2sro!4v1731240004796!5m2!1sru!2sro"
            width="100%" height="520px" className="rounded-default mb-16" allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"></iframe>
      </SectionWrapper>
  );
};