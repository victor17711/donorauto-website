"use client"

import {
    Button,
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    NavbarMenu,
    NavbarMenuItem,
    NavbarMenuToggle
} from "@nextui-org/react";
import {Image} from "@nextui-org/image";
import {Link} from "@nextui-org/link";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import ShoppingBasket from "@/app/_components/ShoppingBasket";

const linksMap = {
    "/": "Acasă",
    "/services": "Servicii",
    "/shop": "Magazin",
    "/subscriptions": "Abonamente",
    "/regions": "Regiuni",
    "/about": "Despre Noi",
    "/contacts": "Contacte"
}

export default function RootNavbar() {
    const pathName = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [activePage, setActivePage] = useState<string | null>(null);

    useEffect(() => {
        let activeLink: string | null = null;

        Object.keys(linksMap).forEach(link => {
            // If path name starts with any link in the list then set that button active
            if (pathName.startsWith(link)) {
                activeLink = link;
            }
        })

        // If no link is matched and this is not home page then set it to null
        if (activeLink === "/" && pathName !== "/") {
            activeLink = null
        }

        setActivePage(activeLink);
    }, [pathName]);

    useEffect(() => {
        setScrollY(window.scrollY);
    }, [isMenuOpen]);

    return (
        <Navbar
            maxWidth="full"
            height="80px"
            classNames={{
                wrapper: "bg-black px-3 md:px-5 xl:px-20 2xl:px28",
            }}
            onMenuOpenChange={setIsMenuOpen}
        >
            <NavbarContent>
                <NavbarMenuToggle
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    className="lg:hidden"
                />
                <NavbarBrand>
                    <Link href='/'>
                        <Image
                            className="object-contain"
                            style={{minWidth: '150px'}}
                            width={263}
                            height={55}
                            fetchPriority="high"
                            src={"/project-logo.svg"}
                            alt="project logo"
                        />
                    </Link>
                </NavbarBrand>
            </NavbarContent>
            <NavbarContent className="hidden lg:flex text-white lg:gap-1" justify="center">
                {Object.entries(linksMap).map(([key, value]) =>
                    <NavbarItem key={key}>
                        {activePage === key
                            ? <Button radius="full" as={Link} className="bg-[#EE43434D]/30 px-2 xl:px-4" variant="light"
                                      href={key}>
                                {value}
                            </Button>
                            : <Button radius="full" as={Link} className="px-2 xl:px-4" variant="light" href={key}>
                                {value}
                            </Button>}
                    </NavbarItem>
                )}
            </NavbarContent>
            <NavbarContent justify="end">
                {activePage === '/shop' && (
                    <NavbarItem>
                        <ShoppingBasket/>
                    </NavbarItem>
                )}
                <NavbarItem>
                    <Button radius="full" className="bg-primary" as={Link} href="#">
                        Sună acum
                    </Button>
                </NavbarItem>
            </NavbarContent>
            <NavbarMenu className={`${scrollY < 40 ? "translate-y-[40px]" : ""}`}>
                {Object.entries(linksMap).map(([key, value]) =>
                    <NavbarMenuItem key={key}>
                        {activePage === key
                            ? <Button radius="full" as={Link} className="bg-[#EE43434D]/30" variant="light" href={key}
                                      fullWidth>
                                {value}
                            </Button>
                            : <Button radius="full" as={Link} variant="light" href={key} fullWidth>
                                {value}
                            </Button>}
                    </NavbarMenuItem>
                )}
            </NavbarMenu>
        </Navbar>
    );
};