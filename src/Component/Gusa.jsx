import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Gusa = () => {
  const topH1Ref = useRef(null);
  const sliderH1Ref = useRef(null);
  const paraRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
   
    gsap.fromTo(
      topH1Ref.current,
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: topH1Ref.current,
          start: "top 85%",
        },
      }
    );

    
    gsap.fromTo(
      sliderH1Ref.current,
      { opacity: 0, x: -150 },
      {
        opacity: 1,
        x: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sliderH1Ref.current,
          start: "top 90%",
        },
      }
    );

   
    gsap.fromTo(
      paraRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 85%",
        },
      }
    );

  
    gsap.fromTo(
      imgRef.current,
      { opacity: 0, x: 150 },
      {
        opacity: 1,
        x: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 90%",
        },
      }
    );
  }, []);

  return (
    <section
      className="
        w-full min-h-screen flex items-center justify-between 
        px-[6vw] py-[4vw] overflow-hidden

        /* MOBILE layout */
        max-md:flex-col max-md:justify-center max-md:items-center max-md:gap-[10vw]
      "
    >
      {/* LEFT TEXT SECTION */}
      <div
        className="
          w-1/2 flex flex-col justify-center space-y-[3vw] -mt-[1vw]

          /* MOBILE */
          max-md:w-full max-md:text-center max-md:space-y-[6vw] max-md:-mt-0
        "
      >
        <h1
          ref={topH1Ref}
          className="
            text-[1.3vw] font-bold leading-tight uppercase opacity-0

            /* MOBILE */
            max-md:text-[4vw]
          "
        >
          Gusa: SUSTAINABLE. Flavourful. Unforgettable.
        </h1>

        <h1
          ref={sliderH1Ref}
          className="
            text-[5vw] font-bold leading-[4vw] uppercase opacity-0

            /* MOBILE */
            max-md:text-[10vw] max-md:leading-[9vw]
          "
        >
          Fermented goodness
        </h1>

        <p
          ref={paraRef}
          className="
            text-[1.2vw] leading-tight max-w-[60%] opacity-0

            /* MOBILE */
            max-md:text-[4vw] max-md:leading-[5vw] max-md:max-w-[90%] max-md:mx-auto
          "
        >
          Boldly crafted in Rwanda, Gusa (Meaning Only) brings you the vibrant
          flavour of our finest chillies fermented to perfection.
        </p>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div
        className="
          w-1/2 flex justify-end

          /* MOBILE */
          max-md:w-full max-md:flex max-md:justify-center
        "
      >
        <div
          ref={imgRef}
          className="
            w-[40vw] h-[28vw] opacity-0

            /* MOBILE */
            max-md:w-[90vw] max-md:h-[60vw]
          "
        >
          <img
            src="/Gusa.png"
            alt="Gusa"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Gusa;
