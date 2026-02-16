import Image from "next/image";
import TextExpander from "./TextExpander";
import { UsersIcon, MapPinIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { getPainting } from "../_lib/data-service";

async function Painting({ painting }) {
  const paintings = await getPainting();
  console.log(paintings);

  const { id, title, dimensions, year, highres, medium } = painting;

  return (
    <div className="grid grid-cols-[3fr_4fr] gap-20 border border-primary-800 py-3 px-10 mb-24">
      <div className="relative scale-[1.15] -translate-x-3">
        <Image
          src={highres}
          fill
          className="object-cover"
          alt={`Painting ${title}}`}
        />
        <span>
          <i>{title}</i>, {dimensions}, {medium}, {year}
        </span>
      </div>
    </div>
  );
}

export default Painting;
