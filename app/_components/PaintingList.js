import { unstable_noStore } from "next/cache";
import { getShootingArt } from "../_lib/data-service";
import PaintingCard from "./PaintingCard";

async function PaintingList() {
  // unstable_noStore();

  const paintings = await getShootingArt();

  if (!paintings.length) return null;

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl: gap-14">
      {paintings.map((painting) => (
        <PaintingCard painting={painting} key={painting.id} />
      ))}
    </div>
  );
}

export default PaintingList;
