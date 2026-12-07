import Link from "next/link";
import Image from "next/image";
import Leaf from "@/assets/leaf-logo.png";
import Button from "@/components/common/Button";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <div className="flex items-center justify-center">
      <header className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 items-center justify-between gap-3 rounded-full bg-black/70 px-4 py-2 text-sm text-white backdrop-blur-md sm:px-6">
        <Link
          href="/"
          aria-label="UrbanScape Studio home"
          className="flex flex-col items-center gap-0.5"
        >
          <Image
            src={Leaf}
            alt="leaf-logo"
            width={36}
            height={36}
            className="size-9"
            priority
          />
          <span className="whitespace-nowrap font-serif text-[9px] font-semibold leading-none tracking-wide text-white">
            UrbanScape Studio
          </span>
        </Link>
        <nav className="hidden items-center justify-center md:flex">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navigation.map((item) => (
              <li
                key={item.href}
                className="transition duration-300 hover:scale-105 hover:text-green-600"
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href="#" className="hidden sm:block" aria-label="Shopping cart">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-6"
            >
              <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
            </svg>
          </a>
          <Button size="small" shape="rounded-full">
            GET A QUOTE
          </Button>
          <details className="relative md:hidden">
            <summary className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-white/30">
              <span className="sr-only">Open navigation menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="size-5"
              >
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <nav className="absolute right-0 top-12 min-w-40 rounded-xl bg-black/95 p-3 shadow-lg">
              <ul className="flex flex-col gap-3">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </header>
    </div>
  );
}
