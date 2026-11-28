import { navigationLinks } from "@/data/navigation";

export default function Navigation() {
  return (
    <nav
      className="
        flex items-center
        gap-7
        lg:gap-9
      "
      aria-label="Navigation principale"
    >
      {navigationLinks.map(({ label, href }) => (
        <a
          href={href}
          key={href}
          className="
            relative
            py-2
            text-[9px]
            font-medium
            uppercase
            tracking-[0.18em]
            text-[#f3ecdf]/75
            transition-colors duration-300
            hover:text-[#f3ecdf]
            after:absolute
            after:bottom-0
            after:left-0
            after:h-px
            after:w-0
            after:bg-[#c9a56b]
            after:transition-all
            after:duration-300
            hover:after:w-full
          "
        >
          {label}
        </a>
      ))}
    </nav>
  );
}