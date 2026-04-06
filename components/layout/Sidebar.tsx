"use client";

import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

const links = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Products", href: "/dashboard/products" },
    { name: "Orders", href: "/dashboard/orders" },
    { name: "Users", href: "/dashboard/users" },
];
const Sidebar = () => {

    return (
        <>
            {/* Mobile Sidebar */}
            <div className="md:hidden p-2">
                <Sheet >
                    <SheetTrigger asChild>
                        <Button variant="outline" >
                            <Menu />
                        </Button>
                    </SheetTrigger>

                    <SheetContent side="left">
                        {links.map((link) => (
                            <Link key={link.name} href={link.href} className="block py-4 px-2">
                                {link.name}
                            </Link>
                        ))}
                    </SheetContent>
                </Sheet>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden md:block w-64 border-r p-4">
                <h2  className="font-bold mb-4">
                    <Link href={"/"} >
                    Home
                    </Link>
                </h2>

                {links.map((link) => (
                    <Link key={link.name} href={link.href} className="block py-2">
                        {link.name}
                    </Link>
                ))}
            </div>
        </>
    );

}

export default Sidebar
