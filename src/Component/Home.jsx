import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Home = ({ onShowCanvas }) => {
  const titleRef = useRef(null);
  const topText1Ref = useRef(null);
  const topText2Ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );
 
    gsap.fromTo(
      topText1Ref.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.4 }
    );

    gsap.fromTo(
      topText2Ref.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.6 }
    );
  }, []);

  return (
    <div className="w-full relative">

      {/* Top text 1 */}
      <h1
        ref={topText1Ref}
        className="
          absolute opacity-0 font-semibold tracking-tighter text-left

          /* MOBILE */
          text-[6.5vw] leading-[6.5vw] left-[5vw] top-[21vw] w-[90vw]

          /* DESKTOP */
          md:text-[2.5vw] md:leading-[2.5vw]
          md:left-[17vw] md:top-[5.6vw] md:w-[40vw]
        "
      >
        Welcome to the multi-award-winning Chilli Mash Company. We’re an aspiring, ethical,
        sustainable vertical supply chain for raw ingredients and manufacturers of pures,
        mashes and condiments.
      </h1>

      {/* Top text 2 */}
      <h3
        ref={topText2Ref}
        className="
          absolute opacity-0 font-semibold tracking-tighter text-left

          /* MOBILE */
          text-[5vw] leading-[5.5vw] left-[5vw] top-[80vw] w-[90vw]

          /* DESKTOP */
          md:text-[1.1vw] md:leading-[1.2vw]
          md:left-[57.5vw] md:top-[25vw] md:w-[28vw]
        "
      >
        we craft bold and delicious chilli products that are as flavourful as they are sustainable.
        Our unique SEED to SAUCE approach helps us to create rich, natural products that celebrate
        every fiery pod.
      </h3>
      <h1
        ref={titleRef}
        onClick={onShowCanvas}
        onMouseEnter={() => {
          window.dispatchEvent(new CustomEvent("cursor-big"));
          window.dispatchEvent(new CustomEvent("cursor-enter-text"));
        }}
        onMouseLeave={() => {
          window.dispatchEvent(new CustomEvent("cursor-small"));
          window.dispatchEvent(new CustomEvent("cursor-leave-text"));
        }}
        className="
          special-text absolute opacity-0 font-bold tracking-tighter cursor-pointer

          /* MOBILE */
          text-[25vw] leading-[20vw] left-[1vw] top-[125vw]

          /* DESKTOP */
          md:text-[8.5vw] md:left-[2vw] md:top-[32vw]
        "
      >
        Bold Spice{" "}
        
        <span className="inline md:hidden text-[7vw] text-red-500 tracking-tight font-bold align-middle">
          (Click me)
        </span>{" "}
        
        Endless Flavour
      </h1>

    </div>
  );
};

export default Home;
