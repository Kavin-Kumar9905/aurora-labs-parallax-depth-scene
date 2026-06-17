const stars = document.querySelector(".stars");

const nebula1 = document.querySelector(".nebula-1");
const nebula2 = document.querySelector(".nebula-2");

const planet1 = document.querySelector(".planet-1");
const planet2 = document.querySelector(".planet-2");

const shape1 = document.querySelector(".shape-1");
const shape2 = document.querySelector(".shape-2");
const shape3 = document.querySelector(".shape-3");

let scrollYValue = 0;
let ticking = false;

window.addEventListener("scroll", () => {

  scrollYValue = window.scrollY;

  if(!ticking){

    requestAnimationFrame(updateParallax);

    ticking = true;
  }

});

function updateParallax(){

  stars.style.transform =
    `translateY(${scrollYValue * 0.10}px)`;

  nebula1.style.transform =
    `translateY(${scrollYValue * 0.25}px)`;

  nebula2.style.transform =
    `translateY(${scrollYValue * -0.18}px)`;

  planet1.style.transform =
    `translateY(${scrollYValue * 0.40}px)`;

  planet2.style.transform =
    `translateY(${scrollYValue * -0.30}px)`;

  shape1.style.transform =
    `translateY(${scrollYValue * 0.60}px)
     rotate(${20 + scrollYValue * 0.03}deg)`;

  shape2.style.transform =
    `translateY(${scrollYValue * -0.50}px)
     rotate(${scrollYValue * 0.04}deg)`;

  shape3.style.transform =
    `translateY(${scrollYValue * 0.35}px)
     rotate(${45 + scrollYValue * 0.05}deg)`;

  ticking = false;
}

updateParallax();

/* Optional fade-in for panels */

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach(entry => {

      if(entry.isIntersecting){

        entry.target.animate(
          [
            {
              opacity:0,
              transform:"translateY(40px)"
            },
            {
              opacity:1,
              transform:"translateY(0)"
            }
          ],
          {
            duration:800,
            fill:"forwards"
          }
        );

        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold:0.15
  }
);

document
  .querySelectorAll(".panel,.flow-node")
  .forEach(element => {

    element.style.opacity = "0";

    observer.observe(element);

  });