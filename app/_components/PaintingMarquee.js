import { getPaintings } from "../_lib/data-service";
import Marquee from "./Marquee";

const slides = document.querySelectorAll(".slide");
const btnLeft = document.querySelector(".slider__btn--left");
const btnRight = document.querySelector(".slider__btn--right");

let curSlide = 0;
const maxSlide = slides.length;
console.log(slides);

const goToSlide = function (slide) {
  slides.forEach(
    (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
  );
};

goToSlide(0);

const nextSlide = function () {
  if (curSlide === maxSlide - 1) {
    curSlide = 0;
  } else {
    curSlide++;
  }
  goToSlide(curSlide);
};

const prevSlide = function () {
  if (curSlide === 0) {
    curSlide = maxSlide - 1;
  } else {
    curSlide--;
  }
  goToSlide(curSlide);
};

if (painting) {
  btnRight.addEventListener("click", nextSlide);
  btnLeft.addEventListener("click", prevSlide);
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") prevSlide();
  e.key === "ArrowRight" && nextSlide();
});

async function PaintingMarquee() {
  const paintings = await getPaintings();

  return (
    <div>
      {paintings.map((painting) => (
        <Marquee painting={painting} key={painting.id} />
      ))}
    </div>
  );
}

export default PaintingMarquee;
