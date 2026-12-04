import Link from "next/link";
import Image from "next/image";
import logo from "@/public/icon.svg";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-4 z-10">
      {/* <Image
        src={logo}
        height="60"
        width="60"
        quality={80}
        alt="Alex Puz logo"
      /> */}

      <span className="text-xl font-semibold text-black my-3.5">
        I SHOOT ART NYC
      </span>
    </Link>
  );
}

export default Logo;
