"use client";

import { INavItem } from "@/interfaces/NavItems.interface";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const showMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navItems: INavItem[] = [
    { id: 1, name: "main", href: "/" },
    { id: 2, name: "portfolio", href: "/portfolio" },
    { id: 3, name: "about", href: "/about" },
    { id: 4, name: "contact", href: "/contact" },
  ];

  return (
    <header className="relative">
      <div className="container mx-auto flex items-center justify-between border-b py-5 lg:py-7">
        <Link href={"/"}>Aleksi&apos;s Portfolio</Link>

        <nav className="hidden gap-x-6 items-center sm:flex">
          {navItems.map(({ id, href, name }) => (
            <Link
              key={id}
              href={href}
              className={`${pathname === href ? `text-white` : `text-black`} capitalize`}
            >
              {name}
            </Link>
          ))}
        </nav>

        <Menu className="sm:hidden" onClick={showMenu} />
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}

      <div
        className={`fixed top-0 right-0 h-screen w-2/3 bg-white z-50 pt-16 px-3 transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <X onClick={() => setIsOpen(false)} className="fixed right-3 top-5" />

        <nav className="flex flex-col gap-y-6 border-t pt-10 text-center">
          {navItems.map(({ id, href, name }) => (
            <Link
              onClick={() => setIsOpen(false)}
              key={id}
              href={href}
              className={`${pathname === href ? `text-white` : `text-black`} capitalize text-xl`}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
