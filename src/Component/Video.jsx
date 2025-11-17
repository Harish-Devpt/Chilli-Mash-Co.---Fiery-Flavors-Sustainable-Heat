import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Video = () => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    const text = textRef.current;

    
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

   
    gsap.fromTo(
      text,
      { y: 100, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          end: "bottom 75%",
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
       
        <video
          src="https://cdn.shopify.com/videos/c/o/v/0838dae182c4430eac6ec741e707e4b7.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />

       
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

       
        <div
          ref={textRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center text-white !important"
        >
          <h1 className="text-[10vw] font-bold tracking-tighter leading-[8vw] uppercase drop-shadow-lg">
            Chilli Mash Co.
          </h1>
          <p className="text-[4vw] mt-4 font-light max-w-[80%] uppercase tracking-tight drop-shadow-md">
            Mastering Heat! One Batch At a Time!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Video;
    