import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-4 z-10 shrink-0">
      <span className="text-xl font-semibold text-black my-3.5 whitespace-nowrap">
        YAO SHOOTS ART
      </span>
    </Link>
  );
}

export default Logo;
