import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ImgInfo = () => {
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const fadeIn = (el) => {
      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",   
            toggleActions: "play none none reverse",
          },
        }
      );
    };

    fadeIn(text1Ref.current);
    fadeIn(text2Ref.current);
  }, []);

  return (
    <div className="w-full h-screen relative">
      <h1
        ref={text1Ref}
        className="text-[5.5vw] md:text-[2vw] text-center w-[90vw] md:w-[68vw] absolute font-normal tracking-tight leading-[6vw] md:leading-[2.5vw] left-[4.6vw] md:left-[15vw] top-[25vw] md:top-[10vw] opacity-0"
      >
        Here at CHILLI MASH CO. we craft bold and delicious chilli products that
        are as flavourful as they are sustainable. Our unique SEED to SAUCE
        approach helps us to create rich, natural products that celebrate every
        fiery pod. From vibrant, fresh chillies to our intense, flavour-packed
        chilli mash, we turn nature's heat into something special.
      </h1>

      <h1
        ref={text2Ref}
        className="text-[5.5vw] md:text-[2vw] text-center w-[90vw] md:w-[68vw] absolute font-normal tracking-tight leading-[6vw] md:leading-[2.5vw] left-[4.6vw] md:left-[15vw] top-[120vw] md:top-[30vw] opacity-0"
      >
        Our chilli products, packaged with care in recyclable jars and bottles,
        are perfect for adding spice to your favourite dishes. Whether
        experimenting with fiery recipes or seeking a trusted kitchen staple,
        you can enjoy the kick of CHILLI MASH CO. delivered straight to your
        door. Embrace the heat and discover your new favourite chilli fix today!
      </h1>
    </div>
  );
};

export default ImgInfo;
