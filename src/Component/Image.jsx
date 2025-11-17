import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Image = () => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;

   
    gsap.fromTo(
      wrapper,
      { y: 150, scale: 0.7, opacity: 0, borderRadius: "0rem" },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        borderRadius: "3rem",
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 90%",
          end: "bottom 70%",
          scrub: true,
        },
      }
    );

    ScrollTrigger.refresh();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        ref={wrapperRef}
        className="relative w-[110%] h-[110vh] rounded-[3rem] overflow-hidden shadow-2xl"
      >
    
        <img
          src="https://chillimashcompany.com/cdn/shop/files/splash-reaper-hot.jpg?v=1741211048"
          alt="Chilli Mash Image"
          className="w-full h-full object-cover"
        />

       
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
      </div>
    </section>
  );
};

export default Image;
