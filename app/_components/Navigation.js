import Link from "next/link";

export default async function Navigation() {
  return (
    <nav className="z-10 text-xl">
      <ul className="flex flex-col gap-[1rem] ">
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
            className="hover:text-accent-400 transition-colors flex items-center gap-4"
          >
            Contact
          </Link>
        </li>
        <li>
          <Link
            href="/service"
            className="hover:text-accent-400 transition-colors flex items-center gap-4"
          >
            Service
          </Link>
        </li>
      </ul>
    </nav>
  );
}
