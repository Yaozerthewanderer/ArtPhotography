import Image from "next/image";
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
