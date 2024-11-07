import {Image} from "@nextui-org/image";
import {HiOutlineArrowRight, HiOutlinePhone} from "react-icons/hi";
import {MdOutlineEmail} from "react-icons/md";
import {Button, Input} from "@nextui-org/react";
import {FaFacebookF, FaInstagram, FaLinkedinIn} from "react-icons/fa";
import {Link} from "@nextui-org/link";

const quickLinksMap = {
  "Home": "/",
  "About": "/about",
  "Listings": "#",
  "Services": "/services",
  "Blogs": "/blogs",
  "Become an Agent": "#"
}

const discoveryMap = {
  "Canada": "#",
  "United States": "#",
  "Germany": "#",
  "Africa": "#",
  "India": "#",
}


export default async function Footer() {

  return (
      <footer className="h-[420px] pt-16 flex flex-col justify-between">
        <div className="flex flex-col md:flex-row gap-10 xl:gap-20 mx-4 lg:mx-28">
          {/*-------------Column 1---------------*/}
          <div className="flex flex-col gap-6 md:w-[25%]">
            <Image
                className="object-contain"
                height={55}
                fetchPriority="high"
                src={"/project-logo.svg"}
                alt="project logo"
            />
            <p>
              2728 Hickory StreetSalt
              Lake City, UT 84104
            </p>
            <div className="flex gap-2 items-center mt-5">
              <HiOutlinePhone size={20}/>
              <p>
                +373 206-214-2298
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MdOutlineEmail size={20}/>
              <p>
                support@donorauto.md
              </p>
            </div>
          </div>
          <div className="flex gap-10 xl:gap-20">
            {/*-------------Column 2---------------*/}
            <div className="flex flex-col gap-8">
              <p className="text-lg font-medium">
                Quick Links
              </p>
              <ul className="flex flex-col gap-3">
                {Object.entries(quickLinksMap).map(([key, value]) =>
                    <li key={key}>
                      <a href={value}>{key}</a>
                    </li>
                )}
              </ul>
            </div>
            {/*-------------Column 3---------------*/}
            <div className="flex flex-col gap-8">
              <p className="text-lg font-medium">
                Discovery
              </p>
              <ul className="flex flex-col gap-3">
                {Object.entries(discoveryMap).map(([key, value]) =>
                    <li key={key}>
                      <a href={value}>{key}</a>
                    </li>
                )}
              </ul>
            </div>
          </div>
          {/*-------------Column 4---------------*/}
          <div className="flex flex-col gap-4">
            <p className="text-lg font-medium">
              Subscribe to our <br/> Newsletter!
            </p>
            <Input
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
                endContent={
                  <Button className="bg-secondary" radius="full" isIconOnly>
                    <HiOutlineArrowRight size={20}/>
                  </Button>
                }
            />
            <p className="text-lg font-medium mt-4">
              Follow Us on
            </p>
            <div className="flex gap-1">
              <Button
                  as={Link}
                  isIconOnly
                  variant="light"
                  radius="full"
                  className="text-secondary"
                  color="danger"
                  href="#"
              >
                <FaLinkedinIn size={22}/>
              </Button>
              <Button
                  as={Link}
                  isIconOnly
                  variant="light"
                  radius="full"
                  className="text-secondary"
                  color="danger"
                  href="#"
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
                  href="#"
              >
                <FaInstagram size={22}/>
              </Button>
            </div>
          </div>
        </div>
        <div className="bg-[#0B090A] text-[10px] sm:text-xs md:text-base w-full min-h-[50px] gap-2 flex justify-between items-center px-4 lg:px-28 text-[#AAAAAA]">
          <p>
            2024 © DonorAuto – All rights reserved
          </p>
          <div className="flex gap-2 sm:gap-4 md:gap-10">
            <a href="#">
              Termeni și Condiții
            </a>
            <a href="#">
              Confidențialitate
            </a>
            <a href="#">
              Disclaimer
            </a>
          </div>
        </div>
      </footer>
  );
};