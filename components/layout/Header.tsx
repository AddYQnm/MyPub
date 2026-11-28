import Image from "next/image";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header
      className="
        absolute inset-x-0 top-0 z-50
        flex h-16 items-center
        justify-between
        border-b border-[#f3ecdf]/10
        px-5
        text-[#f3ecdf]
        sm:px-8
        lg:h-[72px]
        lg:px-12
        xl:px-16
      "
    >
      {/* LOGO */}
      <a
        href="/"
        className="
          relative
          flex h-9 w-24
          shrink-0
          items-center
          transition-opacity duration-300
          hover:opacity-80
        "
        aria-label="MY PUB - Accueil"
      >
        <Image
          src="/images/logo.png"
          alt="MY PUB"
          fill
          priority
          className="object-contain object-left"
        />
      </a>

      {/* NAVIGATION */}
      <div className="hidden md:flex">
        <Navigation />
      </div>

      {/* ACTIONS */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* MENU */}
      <a
  href="/carte"
  className="
    group hidden items-center gap-2
    sm:flex
  "
>
          <span
            className="
              text-[9px]
              font-medium
              uppercase
              tracking-[0.18em]
              text-[#f3ecdf]/90
              transition-colors duration-300
              group-hover:text-[#c9a56b]
            "
          >
            Menu
          </span>

          <span
            className="
              grid h-6 w-6
              place-items-center
              bg-[#c9a56b]
              text-[11px]
              text-[#211b13]
              transition-all duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:bg-[#f0e8da]
            "
          >
            ↗
          </span>
        </a>

        {/* NOUS TROUVER */}
        <a
          href="#contact"
          className="
            group
            flex items-center gap-2
          "
        >
          <span
            className="
              text-[9px]
              font-medium
              uppercase
              tracking-[0.18em]
              text-[#f3ecdf]/90
              transition-colors duration-300
              group-hover:text-[#c9a56b]
            "
          >
            Nous trouver
          </span>

          <span
            className="
              grid h-6 w-6
              place-items-center
              bg-[#c9a56b]
              text-[11px]
              text-[#211b13]
              transition-all duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:bg-[#f0e8da]
            "
          >
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}