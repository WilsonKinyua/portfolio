"use client"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTrigger,
} from "@/components/ui/sheet"
import Link from "next/link"
import { Button } from "./ui/button"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Separator } from "./ui/separator"
import SocialLinks from "./social-links"
import { pacifico } from "@/lib/fonts"
import { useEffect } from "react"
import Hire from "./forms/hire"
export default function Navbar() {
    const pathname = usePathname()

    // handle scroll
    useEffect(() => {
        const handleScroll = () => {
            const navbar = document.querySelector(".navbar");
            if (navbar) {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                if (scrollTop > 0) {
                    navbar.classList.add("navbar-glassmorphism");
                    navbar.classList.add("shadow-md");
                } else {
                    navbar.classList.remove("navbar-glassmorphism");
                    navbar.classList.remove("shadow-md");
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="sticky top-0 z-10 navbar">
            <div className="flex justify-between items-center py-5 container mx-auto">
                <Link href={"/"} className={`${pacifico.className} text-2xl`}>
                    <span className="text-primary">W</span>ilson <span className="text-primary">K</span>inyua
                </Link>
                <NavigationMenu>
                    <NavigationMenuList className="hidden lg:flex">
                        <NavigationMenuItem>
                            <Link href="#about" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    About
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href="#case-studies" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    Case Studies
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href="#projects" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    Projects
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href="#offers" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    Services
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href="#resume" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    Resume
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Link href="#contact" legacyBehavior passHref>
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    Contact
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button
                                        className="font-semibold"
                                    >
                                        Hire Me
                                    </Button>
                                </SheetTrigger>
                                <SheetContent
                                    side="right"
                                    className="bg-secondary overflow-auto"
                                >
                                    <SheetHeader>
                                        <SheetDescription
                                            className="my-10"
                                        >
                                            <p className="leading-8">
                                                Have a project you&apos;d like to discuss? I&apos;d love to hear from you.
                                            </p>
                                            <Hire />
                                            <Separator
                                                className="my-10"
                                            />
                                            <p className="uppercase mb-5">Find me</p>
                                            <SocialLinks />
                                            <Separator
                                                className="my-10"
                                            />
                                        </SheetDescription>
                                    </SheetHeader>
                                </SheetContent>
                            </Sheet>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
                <div className="lg:hidden flex">
                    <Sheet>
                        <SheetTrigger aria-label="Open navigation menu">
                            <Menu
                                size={24}
                                className="text-primary"
                                aria-hidden="true"
                            />
                        </SheetTrigger>
                        <SheetContent
                            side="left"
                            className="bg-secondary overflow-auto"
                        >
                            <SheetHeader>
                                <SheetDescription
                                    className="my-10"
                                >
                                    <p className="leading-8">
                                        Senior Software Engineer with 7+ years of experience building high-performance frontend applications for SaaS and fintech teams.
                                    </p>
                                    <Separator
                                        className="my-10"
                                    />
                                    <ul
                                        className="grid grid-cols-3 gap-5 font-semibold"
                                    >
                                        <li>
                                            <Link
                                                href="/"
                                                className={`${pathname === "/" ? "dark:text-primary text-primary" : ""}`}
                                            >
                                                Home
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="#about"
                                                className="transition duration-500 hover:text-primary"
                                            >
                                                About
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="#case-studies"
                                                className="transition duration-500 hover:text-primary"
                                            >
                                                Work
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="#projects"
                                                className="transition duration-500 hover:text-primary"
                                            >
                                                Projects
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="#offers"
                                                className="transition duration-500 hover:text-primary"
                                            >
                                                Services
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="#resume"
                                                className="transition duration-500 hover:text-primary"
                                            >
                                                Resume
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="#contact"
                                                className="transition duration-500 hover:text-primary"
                                            >
                                                Contact
                                            </Link>
                                        </li>
                                    </ul>
                                    <Separator
                                        className="my-10"
                                    />
                                    <p className="uppercase mb-5">Find me</p>
                                    <SocialLinks />
                                    <Separator
                                        className="my-10"
                                    />
                                </SheetDescription>
                            </SheetHeader>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </div>
    )
}
