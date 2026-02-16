"use client";
import Image from "next/image";
import { useState } from "react";
import { BiChevronLeft } from "react-icons/bi";
import { CgChevronRight } from "react-icons/cg";

function Marquee({ data }) {
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    setSlide(slide === data.length - 1 ? 0 : slide + 1);
  };

  const prevSlide = () => {
    setSlide(slide === 0 ? data.length - 1 : slide - 1);
  };

  return (
    <>
      {data.map((painting, idx) => (
        // <div className="aspect-[3/4]" key={idx}>
        //   <Image
        //     className={
        //       slide === idx
        //         ? " flex w-full h-full shrink-0 grow-0 object-contain transition-transform:translate transition:duration-300 ease-in-out"
        //         : "hidden"
        //     }
        //     alt="installation photos"
        //     src={painting.image}
        //     fill
        //     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        //     style={{ translate: `${100 * idx}%` }}
        //   />
        // </div>

        <Image
          className={
            slide === idx
              ? " w-full h-full shrink-0 grow-0 object-contain transition-transform:translate transition:duration-300 ease-in-out"
              : "hidden"
          }
          alt="installation photos"
          src={painting.image}
          fill
          key={idx}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 75vw"
        />
      ))}

      <button className="text-[2.5rem] absolute left-[-5%] top-[95%] -translate-x-1/2 -translate-y-1/2">
        <BiChevronLeft
          onClick={prevSlide}
          className="transition-transform duration-[1000ms]"
        />
      </button>

      <button className="text-[2rem] absolute left-[-1%] top-[95%] -translate-x-1/2 -translate-y-1/2">
        <CgChevronRight
          onClick={nextSlide}
          className="transition-transform duration-[1000ms]"
        />
      </button>
    </>
  );
}

export default Marquee;
