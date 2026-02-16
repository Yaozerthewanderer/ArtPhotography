import CabinCard from "./PaintingCard";
import { getPaintings } from "@/app/_lib/data-service";
import { unstable_noStore as noStore } from "next/cache";

async function CabinList() {
  //you can opt out in the componet with noStore
  // noStore();
  const painting = await getPaintings();

  if (!painting.length) return null;

  // let displayedPainting;
  // if (filter === "all") displayedPainting = painting;
  // if (filter === "small")
  //   displayedPainting = painting.filter((cabin) => cabin.maxCapacity <= 3);
  // if (filter === "medium")
  //   displayedCabins = cabins.filter(
  //     (cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7
  //   );
  // if (filter === "large")
  //   displayedCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {painting.map((painting) => (
        <CabinCard painting={painting} key={painting.id} />
      ))}
    </div>
  );
}

export default CabinList;
