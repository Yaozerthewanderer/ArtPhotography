import Link from "next/link";

export default async function Navigation() {
  return (
    <nav className="z-10 text-xl w-full">
      <ul className="flex flex-row justify-end items-center gap-4 xl:flex-col xl:items-start xl:gap-[1rem]">
        <li>
          <Link
            href="/portfolio"
            className="hover:text-accent-400 transition-colors"
          >
            Portfolio
          </Link>
        </li>

        <li>
          <Link
            href="/contact"
            className="hover:text-accent-400 transition-colors"
          >
            Contact
          </Link>
        </li>

        {/* <li>
          <Link
            href="/service"
            className="hover:text-accent-400 transition-colors"
          >
            Service
          </Link>
        </li> */}
      </ul>
    </nav>
  );
}
