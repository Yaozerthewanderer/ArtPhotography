import Painting from "@/app/_components/Painting";

import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getPainting, getPaintings } from "@/app/_lib/data-service";
import { Suspense } from "react";

export async function generateMetadata({ params }) {
  const { paintingId } = await params;
  const { name } = await getPainting(paintingId);
  // const { name } = await getCabin(params.cabinId);
  return { title: `Painting ${title}` };
}

//tell next js a head of time what routes for performance. Static pregenerated
export async function generateStaticParams() {
  const paintings = await getPaintings();

  const ids = paintings.map((painting) => ({
    paintingId: String(painting.id),
  }));
  console.log(ids);
  return ids;
}

//Dynamic data has params as default
export default async function Page({ params }) {
  const { paintingId } = await params; //params is an async function now

  // const cabin = await getCabin(params.cabinId);
  const painting = await getPainting(paintingId);

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Painting painting={painting} />
      <div>
        <h2 className="text-5xl font-semibold text-center">
          {/* Reserve {painting.title} today. Pay on arrival. */}
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation painting={painting} />
        </Suspense>
      </div>
    </div>
  );
}
