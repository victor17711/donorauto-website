import {Image} from "@nextui-org/image";
import {HiOutlineArrowRight, HiOutlinePhone} from "react-icons/hi";
import {MdOutlineEmail} from "react-icons/md";
import {Button, Input} from "@nextui-org/react";
import {FaFacebookF, FaInstagram, FaLinkedinIn} from "react-icons/fa";
import {Link} from "@nextui-org/link";
import {carServiceLink, carWashLink, cookiesLink, termsLink} from "@/app/lib/links";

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

export default async function Footer() {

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
            <p>
              2728 Hickory StreetSalt
              Lake City, UT 84104
            </p>
            <div className="flex gap-2 items-center mt-5">
              <HiOutlinePhone className="min-h-[20px] min-w-[20px]"/>
              <p>
                +373 206-214-2298
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MdOutlineEmail className="min-h-[20px] min-w-[20px]"/>
              <p>
                support@donorauto.md
              </p>
            </div>
          </div>
          <div className="flex gap-4 md:gap-10 xl:gap-20 text-white">
            {linkColumns.map(({title, links}, index) =>
                <div key={index} className="flex flex-col gap-8">
                  <p className="text-base sm:text-lg font-medium">
                    {title}
                  </p>
                  <ul className="flex flex-col gap-3 text-white">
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
                </div>
            )}
          </div>
          {/*-------------Column *---------------*/}
          <div className="flex flex-col gap-4">
            <p className="text-lg font-medium">
              Subscribe to our <br/> Newsletter!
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
        <div className="bg-[#0B090A] text-[10px] sm:text-xs md:text-base w-full min-h-[50px] gap-2 flex justify-between items-center px-3 md:px-5 xl:px-20 2xl:px28 text-[#AAAAAA]">
          <p>
            2024 © Megasimetric SRL – All rights reserved
          </p>
          <Link target="_blank" className="text-[#AAAAAA] text-[10px] sm:text-xs md:text-base" href="https://barvyagency.com">
            Powered by Barvy Agency
          </Link>
        </div>
      </footer>
  );
};