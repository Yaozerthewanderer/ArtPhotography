import Link from "next/link";
import Image from "next/image";

import { auth } from "../_lib/auth";

export default async function Navigation() {
  const session = await auth();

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
