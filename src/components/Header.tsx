import Link from "next/link";

function Header() {
  return (
    <header className="bg-red-500">
      <div className="container mx-auto flex items-center justify-between">
        <Link href={"/"}>Aleksi&apos;s Portfolio</Link>

        <nav className="flex gap-x-6 items-center">
          <Link href={"/"}>Main</Link>
          <Link href={"/portfolio"}>Portfolio</Link>
          <Link href={"/about"}>About</Link>
          <Link href={"/contact"}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
