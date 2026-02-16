import Link from "next/link";
import Image from "next/image";
import Navigation from "./_components/Navigation";
import santamonicahomepage from "@/public/santamonicahomepage.jpg";

export default function Page() {
  return (
    <main className="mt-24">
      <Image
        src={santamonicahomepage}
        fill
        placeholder="blur"
        quality={80}
        className="object-cover object-top"
        alt="Santa Monica Installation"
      />
    </main>
  );
}
