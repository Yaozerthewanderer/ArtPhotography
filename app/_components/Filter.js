"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const activeFilter = searchParams.get("year") ?? "all";

  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    //this build the URL in the URL
    params.set("year", filter);
    // This navigate to the route
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="border border-hue1-800 flex">
      <Button
        className="px-5 py-2"
        filter="all"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        All Paintings
      </Button>

      <Button
        filter="2025"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2025
      </Button>

      <Button
        filter="2024"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2024
      </Button>

      <Button
        filter="2023"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2023
      </Button>

      <Button
        filter="2022"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2022
      </Button>

      <Button
        filter="2021"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2021
      </Button>

      <Button
        filter="2020"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2020
      </Button>

      <Button
        filter="2019"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2019
      </Button>

      <Button
        filter="2018"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2018
      </Button>

      <Button
        filter="2017"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2017
      </Button>

      <Button
        filter="2016"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        2016
      </Button>

      <Button
        filter="installation"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        installation photos
      </Button>
    </div>
  );
}

function Button({ filter, handleFilter, activeFilter, children }) {
  return (
    <button
      className={`px-5 py-2 hover:bg-hue1-700 ${
        filter === activeFilter ? "bg-hue1-600 text-hue1-50" : ""
      }`}
      onClick={() => handleFilter(filter)}
    >
      {children}
    </button>
  );
}
export default Filter;
