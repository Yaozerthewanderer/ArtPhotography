"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { BiChevronLeft } from "react-icons/bi";
import { CgChevronRight, CgClose } from "react-icons/cg";

function Marquee({ data = [] }) {
  const [slide, setSlide] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Refs for touch swipe tracking
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setSlide((prev) => (prev === data.length - 1 ? 0 : prev + 1));
  }, [data.length]);

  const prevSlide = useCallback(() => {
    setSlide((prev) => (prev === 0 ? data.length - 1 : prev - 1));
  }, [data.length]);

  // Keyboard navigation (Left, Right, Escape)
  useEffect(() => {
    if (!data.length) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "Escape" && isGalleryOpen) {
        setIsGalleryOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [data.length, prevSlide, nextSlide, isGalleryOpen]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (swipeDistance > minSwipeDistance) {
      nextSlide();
    } else if (swipeDistance < -minSwipeDistance) {
      prevSlide();
    }
  };

  if (!data || data.length === 0) return null;

  return (
    <>
      {/* Main Marquee View with Slide + Fade */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-full overflow-hidden touch-pan-y"
      >
        <div
          style={{ transform: `translateX(-${slide * 100}%)` }}
          className="flex w-full h-full transition-transform duration-500 ease-out"
        >
          {data.map((painting, idx) => (
            <div
              key={painting.id || idx}
              className={`relative w-full h-full shrink-0 grow-0 transition-opacity duration-500 ease-out ${
                slide === idx ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={painting.image}
                alt={painting.title || "installation photos"}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 75vw"
                onClick={() => setIsGalleryOpen(true)}
                className="object-contain cursor-zoom-in"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Navigation Buttons */}
      {/* Previous Button */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous image"
        className="text-[2.5rem] absolute left-2 xl:left-[-5%] top-[95%] -translate-y-1/2 xl:-translate-x-1/2 cursor-pointer z-10 focus:outline-none"
      >
        <BiChevronLeft className="transition-transform duration-300 hover:scale-110" />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next image"
        className="text-[2rem] absolute left-12 xl:left-[-1%] top-[95%] -translate-y-1/2 xl:-translate-x-1/2 cursor-pointer z-10 focus:outline-none"
      >
        <CgChevronRight className="transition-transform duration-300 hover:scale-110" />
      </button>

      {/* Full-Screen Gallery Lightbox Overlay */}
      {isGalleryOpen && (
        <div
          onClick={() => setIsGalleryOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 select-none"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsGalleryOpen(false)}
            aria-label="Close gallery"
            className="absolute top-6 right-6 z-50 text-white text-4xl hover:text-gray-300 cursor-pointer focus:outline-none"
          >
            <CgClose />
          </button>

          {/* Left Gallery Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            aria-label="Previous image in gallery"
            className="hidden sm:block absolute left-6 z-40 text-white text-5xl hover:text-gray-300 cursor-pointer focus:outline-none"
          >
            <BiChevronLeft />
          </button>

          {/* Gallery Sliding + Fading Track */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative w-[90vw] sm:w-[85vw] h-[85vh] overflow-hidden touch-pan-y"
          >
            <div
              style={{ transform: `translateX(-${slide * 100}%)` }}
              className="flex w-full h-full transition-transform duration-500 ease-out"
            >
              {data.map((painting, idx) => (
                <div
                  key={painting.id || idx}
                  className={`relative w-full h-full shrink-0 grow-0 transition-opacity duration-500 ease-out ${
                    slide === idx ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={painting.highres || painting.image}
                    alt={painting.title || "installation photo enlarged"}
                    fill
                    sizes="85vw"
                    priority={idx === slide}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Click-Side Navigation Zones (Left = Back, Right = Forward) */}
            <div
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute inset-y-0 left-0 w-1/2 z-20 cursor-w-resize"
            />
            <div
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute inset-y-0 right-0 w-1/2 z-20 cursor-e-resize"
            />
          </div>

          {/* Right Gallery Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            aria-label="Next image in gallery"
            className="hidden sm:block absolute right-6 z-40 text-white text-5xl hover:text-gray-300 cursor-pointer focus:outline-none"
          >
            <CgChevronRight />
          </button>
        </div>
      )}
    </>
  );
}

export default Marquee;
