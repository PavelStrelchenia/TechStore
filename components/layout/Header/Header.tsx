"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import {
    UserRound,
    Heart,
    ShoppingBag,
    Search,
    Menu,
    X,
    ChevronDown,
} from "lucide-react";

const mainLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/categories", label: "Categories" },
    { href: "/about", label: "About" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-black/5 bg-background-primary/90 backdrop-blur-xl">
            <Container className="flex h-[60px] w-full items-center justify-between gap-3 md:gap-8">
                <Link
                    href="/"
                    className="shrink-0 text-[19px] font-bold tracking-tight text-text-primary after:content-['.'] after:text-[#2860FF]"
                    onClick={() => setMenuOpen(false)}
                >
                    TECHSTORE
                </Link>

                <nav aria-label="Main navigation" className="hidden md:block">
                    <ul className="flex list-none items-center gap-6 p-0 lg:gap-8">
                        {mainLinks.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className="nav-link">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <form
                    action="/search"
                    role="search"
                    className="hidden h-9 max-w-[280px] flex-1 items-center gap-2 rounded-lg bg-[#F0F0F1] px-3 lg:flex"
                >
                    <Search size={16} className="shrink-0 text-[#777]" />
                    <input
                        name="q"
                        type="search"
                        placeholder="Search products..."
                        aria-label="Search products"
                        className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#888]"
                    />
                </form>

                <div className="flex items-center gap-1 md:gap-2 lg:gap-4">
                    <Link href="/search" aria-label="Search" className="action-link lg:hidden">
                        <Search size={19} />
                    </Link>
                    <Link href="/profile" aria-label="Open profile" className="action-link">
                        <UserRound size={19} />
                    </Link>
                    <Link href="/favorites" aria-label="Open favorites" className="action-link">
                        <Heart size={19} />
                    </Link>
                    <Link href="/cart" aria-label="Open cart" className="action-link">
                        <ShoppingBag size={19} />
                    </Link>
                    <button
                        type="button"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="action-link md:hidden"
                    >
                        {menuOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </Container>

            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="absolute inset-x-0 top-full border-b border-[#e6e6e8] bg-white px-6 py-5 shadow-lg md:hidden"
                >
                    <nav aria-label="Mobile navigation">
                        <ul className="mx-auto flex max-w-[1280px] flex-col gap-1">
                            {mainLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#f5f5f7] hover:text-[#2860FF]"
                                    >
                                        {item.label}
                                        <ChevronDown size={15} className="-rotate-90 text-[#999]" />
                                    </Link>
                                </li>
                            ))}
                            <li className="mt-2 border-t border-[#eee] pt-2">
                                <Link
                                    href="/deals"
                                    onClick={() => setMenuOpen(false)}
                                    className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#2860FF]"
                                >
                                    Special offers
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
