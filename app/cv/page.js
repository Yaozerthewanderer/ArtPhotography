import { Suspense } from "react";
import PaintingList from "../_components/PaintingList";
import Spinner from "../_components/Spinner";
import Filter from "../_components/Filter";

//Opt out and make it dynamic not static...static rendering makes in dynamic rendering. Depends if your data changes. otherwise use static
// export const revalidate = 3600; // 1 hour Every hour it will fetch data

export const metadata = {
  title: "Paintings",
};

//opts out static route and make it dynamic route which means data is always fresh
//refresh data once a month 60 secs x 30 days aleays needs in sec
export const revalidate = 2592000;
//not need to revalidate since it is dynamic. This code has no effect. leave as refernece

export default async function Page({ searchParams }) {
  //using the URL to grab the server part
  console.log(searchParams);

  const query = await searchParams;

  const filter = query.year ?? "all";

  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        The Paintings of Alex Puz
      </h1>
      {/* <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars. Enjoy nature&apos;s beauty in your own little
        home away from home. The perfect spot for a peaceful, calm vacation.
        Welcome to paradise.
      </p> */}

      <div className="flex justify-end mb-8">
        <Filter />
      </div>

      <Suspense fallback={<Spinner />} key={filter}>
        <PaintingList filter={filter} />
      </Suspense>
    </div>
  );
}
