"use client";

interface INavItem {
  id: number;
  name: string;
  href: string;
}

import Link from "next/link";
import { usePathname } from "next/navigation";

function Header() {
  const pathname = usePathname();

  const navItems: INavItem[] = [
    { id: 1, name: "main", href: "/" },
    { id: 2, name: "portfolio", href: "/portfolio" },
    { id: 3, name: "about", href: "/about" },
    { id: 4, name: "contact", href: "/contact" },
  ];

  return (
    <header className="">
      <div className="container mx-auto flex items-center justify-between px-3 border-b py-7">
        <Link href={"/"}>Aleksi&apos;s Portfolio</Link>

        <nav className="flex gap-x-6 items-center">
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
      </div>
    </header>
  );
}

export default Header;
