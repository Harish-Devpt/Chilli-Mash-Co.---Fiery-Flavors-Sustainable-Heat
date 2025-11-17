import React, { useEffect, useRef, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import gsap from "gsap";

import Canvas from "./Canvas";
import Data from "./Data";
import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import Story from "./Component/Story";
import Project from "./Component/Product";
import Video from "./Component/Video";
import Chilli from "./Component/Chilli";
import ChilliProduct from "./Component/ChilliProduct";
import FeedBack from "./Component/FeedBack";
import Image from "./Component/Image";
import ImgInfo from "./Component/ImgInfo";
import Gusa from "./Component/Gusa";
import Footer from "./Component/Footer";
import CustomCursor from "./Component/CustomCursor";

const App = () => {
  const containerRef = useRef(null);
  const locoRef = useRef(null);
  const growingRef = useRef(null);
  const resetTimeoutsRef = useRef([]);

  const [showCanvas, setShowCanvas] = useState(false);

  useEffect(() => {
    document.title = "Chilli Mash Co. - Fiery Flavors, Sustainable Heat";
  }, []);

  // 🔥🔥 ALWAYS START FROM TOP ON EVERY REFRESH
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Force immediate top reset
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Double safety (fix for Safari + Locomotive)
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 20);
  }, []);

  const music1Ref = useRef(null);
  const music2Ref = useRef(null);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [isMusic2Active, setIsMusic2Active] = useState(false);

  const isMusicOnRef = useRef(false);
  const isMusic2ActiveRef = useRef(false);

  useEffect(() => {
    isMusicOnRef.current = isMusicOn;
  }, [isMusicOn]);

  useEffect(() => {
    isMusic2ActiveRef.current = isMusic2Active;
  }, [isMusic2Active]);

  const getScrollConfig = () => {
    const isMobile = window.innerWidth < 768;

    return {
      el: containerRef.current,
      smooth: true,
      lerp: isMobile ? 0.12 : 0.08,
      multiplier: isMobile ? 0.9 : 1.2,
      smartphone: {
        smooth: true,
        breakpoint: 0,
      },
      tablet: {
        smooth: true,
        breakpoint: 0,
      },
    };
  };

  const forceScrollTop = (locoInstance) => {
    try {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    } catch {}

    if (locoInstance?.scrollTo) {
      try {
        locoInstance.scrollTo(0, { duration: 0 });
      } catch {}
    }
  };

  // 🔥🔥 INITIALIZE LOCOMOTIVE + FORCE TOP 3 TIMES
  useEffect(() => {
    if (!containerRef.current) return;

    const loco = new LocomotiveScroll(getScrollConfig());
    locoRef.current = loco;

    // Triple-force top to fix every browser
    forceScrollTop(loco);
    const t1 = setTimeout(() => forceScrollTop(loco), 50);
    const t2 = setTimeout(() => forceScrollTop(loco), 150);

    resetTimeoutsRef.current.push(t1, t2);

    const handleResize = () => {
      try {
        loco.update();
      } catch {}
    };

    window.addEventListener("resize", handleResize);

    return () => {
      resetTimeoutsRef.current.forEach(clearTimeout);
      try {
        loco.destroy();
      } catch {}
      window.removeEventListener("resize", handleResize);
      locoRef.current = null;
    };
  }, []);

  // ======================
  // (Rest of your code SAME)
  // ======================

  useEffect(() => {
    if (showCanvas) document.body.classList.add("force-black");
    else document.body.classList.remove("force-black");
  }, [showCanvas]);

  const canvasRefs = {
    section1: useRef(null),
    section2: useRef(null),
    section4: useRef(null),
    section5: useRef(null),
    section8: useRef(null),
    section9: useRef(null),
    section10: useRef(null),
    section11: useRef(null),
  };

  const animateAllCanvases = () => {
    Object.values(canvasRefs).forEach((ref) => {
      if (!ref.current || !growingRef.current) return;

      const canvas = ref.current;
      const growing = growingRef.current;

      gsap.set(growing, {
        willChange: "transform, opacity, background-color",
        transformOrigin: "center center",
        force3D: true,
      });

      gsap.set(canvas, {
        willChange: "opacity",
        force3D: true,
      });

      if (showCanvas) {
        gsap.fromTo(
          growing,
          { scale: 0.05, opacity: 0, backgroundColor: "#000" },
          {
            scale: 1,
            opacity: 1,
            backgroundColor: "#FD2C2A",
            duration: 1,
            ease: "power3.out",
          }
        );

        gsap.to(canvas, {
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.5,
          delay: 0.1,
          ease: "power2.out",
        });
      } else {
        gsap.to(canvas, {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.25,
          ease: "power2.out",
        });

        gsap.to(growing, {
          scale: 0,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
        });
      }
    });
  };

  useEffect(() => {
    animateAllCanvases();
  }, [showCanvas]);

  const handleToggleCanvas = (e) => {
    const x = e.clientX;
    const y = e.clientY;

    gsap.set(growingRef.current, {
      left: x,
      top: y,
      xPercent: -50,
      yPercent: -50,
      scale: 0,
    });

    setShowCanvas((prev) => !prev);
  };

  useEffect(() => {
    music1Ref.current = new Audio("/Music-1.mp3");
    music2Ref.current = new Audio("/Music-2.mp3");

    [music1Ref.current, music2Ref.current].forEach((music) => {
      music.loop = true;
      music.volume = 1;
    });
  }, []);

  useEffect(() => {
    const handleMusicToggle = (e) => {
      const turnOn = e.detail?.turnOn;

      if (turnOn) {
        if (isMusic2ActiveRef.current) music2Ref.current.play();
        else music1Ref.current.play();

        setIsMusicOn(true);
        isMusicOnRef.current = true;
      } else {
        if (isMusic2ActiveRef.current) music2Ref.current.pause();
        else music1Ref.current.pause();

        setIsMusicOn(false);
        isMusicOnRef.current = false;
      }
    };

    window.addEventListener("music-toggle", handleMusicToggle);
    return () => window.removeEventListener("music-toggle", handleMusicToggle);
  }, []);

  useEffect(() => {
    const handleToggleSecondMusic = () => {
      if (!isMusicOnRef.current) {
        isMusic2ActiveRef.current = !isMusic2ActiveRef.current;
        setIsMusic2Active(isMusic2ActiveRef.current);
        return;
      }

      if (isMusic2ActiveRef.current) {
        music2Ref.current.pause();
        music2Ref.current.currentTime = 0;
        music1Ref.current.play();
        setIsMusic2Active(false);
        isMusic2ActiveRef.current = false;
      } else {
        music1Ref.current.pause();
        music1Ref.current.currentTime = 0;
        music2Ref.current.play();
        setIsMusic2Active(true);
        isMusic2ActiveRef.current = true;
      }
    };

    window.addEventListener("toggle-second-music", handleToggleSecondMusic);
    return () =>
      window.removeEventListener("toggle-second-music", handleToggleSecondMusic);
  }, []);

  const handleHomeClick = (e) => {
    handleToggleCanvas(e);
    window.dispatchEvent(new Event("toggle-second-music"));
  };

  useEffect(() => {
    return () => {
      music1Ref.current?.pause();
      music2Ref.current?.pause();
    };
  }, []);

  return (
    <>
      <CustomCursor />

      <div
        className="fixed top-0 left-0 w-full z-[9999] navbar-fixed"
        data-scroll-ignore
      >
        <Navbar />
      </div>

      <div
        ref={containerRef}
        data-scroll-container
        className="w-full overflow-x-hidden relative"
      >
        <div ref={growingRef} className="Growing"></div>

        {/* Section 1 */}
        <section className="w-full min-h-screen relative" data-scroll-section>
          <div
            ref={canvasRefs.section1}
            className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
          >
            {Data[0]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <div className="w-full h-screen relative z-[2]">
            <Home onShowCanvas={handleHomeClick} />
          </div>
        </section>

        {/* Section 2 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <div
            ref={canvasRefs.section2}
            className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
          >
            {Data[1]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <div className="h-screen relative z-[2]">
            <Story />
          </div>
        </section>

        {/* Section 3 */}
        <section
          className="w-full relative min-h-screen mt-[17vw]"
          data-scroll-section
        >
          <Project />
        </section>

        {/* Section 4 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <div
            ref={canvasRefs.section4}
            className="absolute inset-0 z-[6] opacity-0 pointer-events-none"
          >
            {Data[3]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <Video />
        </section>

        {/* Section 5 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <div
            ref={canvasRefs.section5}
            className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
          >
            {Data[3]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <div className="relative z-[2]">
            <Chilli />
          </div>
        </section>

        {/* Section 6 */}
        <section
          className="w-full relative min-h-screen mt-[50vw]"
          data-scroll-section
        >
          <ChilliProduct />
        </section>

        {/* Section 7 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <FeedBack />
        </section>

        {/* Section 8 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <div
            ref={canvasRefs.section8}
            className="absolute inset-0 z-[50] opacity-0 pointer-events-none"
          >
            {Data[4]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <Image />
        </section>

        {/* Section 9 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <div
            ref={canvasRefs.section9}
            className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
          >
            {Data[1]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <div className="relative z-[2]">
            <ImgInfo />
          </div>
        </section>

        {/* Section 10 */}
        <section className="w-full relative min-h-screen" data-scroll-section>
          <div
            ref={canvasRefs.section10}
            className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
          >
            {Data[3]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <div className="relative z-[2]">
            <Gusa />
          </div>
        </section>

        {/* Section 11 */}
        <section
          className="w-full relative min-h-screen overflow-hidden"
          data-scroll-section
        >
          <div
            ref={canvasRefs.section11}
            className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
          >
            {Data[5]?.map((canvasData, j) => (
              <Canvas key={j} details={canvasData} />
            ))}
          </div>
          <div className="relative z-[2]">
            <Footer />
          </div>
        </section>
      </div>
    </>
  );
};

export default App;














  // import React, { useEffect, useRef, useState } from "react";
  // import LocomotiveScroll from "locomotive-scroll";
  // import "locomotive-scroll/dist/locomotive-scroll.css";
  // import gsap from "gsap";

  // import Canvas from "./Canvas";
  // import Data from "./Data";
  // import Navbar from "./Component/Navbar";
  // import Home from "./Component/Home";
  // import Story from "./Component/Story";
  // import Project from "./Component/Product";
  // import Video from "./Component/Video";
  // import Chilli from "./Component/Chilli";
  // import ChilliProduct from "./Component/ChilliProduct";
  // import FeedBack from "./Component/FeedBack";
  // import Image from "./Component/Image";
  // import ImgInfo from "./Component/ImgInfo";
  // import Gusa from "./Component/Gusa";
  // import Footer from "./Component/Footer";
  // import CustomCursor from "./Component/CustomCursor"; 

  // const App = () => {
  //   const containerRef = useRef(null);
  //   const locoRef = useRef(null);
  //   const canvasRef = useRef(null);
  //   const growingRef = useRef(null);
  //   const resetTimeoutsRef = useRef([]);

  //   const [showCanvas, setShowCanvas] = useState(false);

  //   // Helper: force various scroll resets (window + document + locomotive)
  //   const forceScrollTop = (locoInstance) => {
  //     // Native resets
  //     try {
  //       window.scrollTo(0, 0);
  //       document.documentElement.scrollTop = 0;
  //       document.body.scrollTop = 0;
  //     } catch (e) {
  //       /* ignore */
  //     }

  //     // Locomotive reset if available
  //     if (locoInstance && typeof locoInstance.scrollTo === "function") {
  //       try {
  //         locoInstance.scrollTo(0, { duration: 0 });
  //       } catch (e) {
  //         // ignore
  //       }
  //     }
  //   };

  //   // ✅ Locomotive Scroll Setup + Robust Scroll-To-Top Fix
  //   useEffect(() => {
  //     if (!containerRef.current) return;

  //     // Prevent browser from restoring scroll position automatically (history/bfcache)
  //     if ("scrollRestoration" in window.history) {
  //       try {
  //         window.history.scrollRestoration = "manual";
  //       } catch (e) {
  //         // some browsers might throw — ignore
  //       }
  //     }

  //     const loco = new LocomotiveScroll({
  //       el: containerRef.current,
  //       smooth: true,
  //       multiplier: 1.2,
  //       lerp: 0.08,
  //     });
  //     locoRef.current = loco;

  //     // Immediately try to force-scroll-to-top (covers cases where script runs early)
  //     forceScrollTop(loco);

  //     // Sometimes the browser restores scroll after JS runs (bfcache/frame timing).
  //     // We'll call multiple times at RAF / setTimeout to catch late restores.
  //     const runMultipleResets = () => {
  //       // immediate RAF
  //       requestAnimationFrame(() => forceScrollTop(loco));

  //       // small timeouts to catch various timings
  //       const t1 = setTimeout(() => forceScrollTop(loco), 20);
  //       const t2 = setTimeout(() => forceScrollTop(loco), 80);
  //       const t3 = setTimeout(() => forceScrollTop(loco), 200);
  //       const t4 = setTimeout(() => forceScrollTop(loco), 600);

  //       resetTimeoutsRef.current.push(t1, t2, t3, t4);
  //     };

  //     runMultipleResets();

  //     // Also reset on beforeunload (when the user refreshes or navigates away)
  //     const onBeforeUnload = () => {
  //       try {
  //         window.scrollTo(0, 0);
  //       } catch (e) {
  //         /* ignore */
  //       }
  //     };
  //     window.addEventListener("beforeunload", onBeforeUnload);

  //     // Ensure locomotive updates on resize / load
  //     const handleResize = () => loco.update();
  //     window.addEventListener("resize", handleResize);
  //     window.addEventListener("load", handleResize);

  //     return () => {
  //       // cleanup timeouts
  //       resetTimeoutsRef.current.forEach((id) => clearTimeout(id));
  //       resetTimeoutsRef.current = [];

  //       // restore history behavior if you want (optional)
  //       try {
  //         if ("scrollRestoration" in window.history) {
  //           window.history.scrollRestoration = "auto";
  //         }
  //       } catch (e) {
  //         // ignore
  //       }

  //       window.removeEventListener("beforeunload", onBeforeUnload);
  //       window.removeEventListener("resize", handleResize);
  //       window.removeEventListener("load", handleResize);

  //       try {
  //         loco.destroy();
  //       } catch (e) {
  //         // ignore
  //       }
  //       locoRef.current = null;
  //     };
  //   }, []);

  //   // ✅ ONLY TEXT + BORDER COLOR BLACK — no icon change
  //   useEffect(() => {
  //     if (showCanvas) {
  //       document.body.classList.add("force-black");
  //     } else {
  //       document.body.classList.remove("force-black");
  //     }
  //   }, [showCanvas]);

  //   // ✅ Smooth Canvas Circle Animation
  //   useEffect(() => {
  //     if (!canvasRef.current || !growingRef.current) return;

  //     const growing = growingRef.current;
  //     const canvas = canvasRef.current;

  //     gsap.set(growing, {
  //       willChange: "transform, background-color",
  //       transformOrigin: "center center",
  //       force3D: true,
  //     });

  //     gsap.set(canvas, {
  //       willChange: "opacity",
  //       force3D: true,
  //     });

  //     if (showCanvas) {
  //       gsap.to(growing, {
  //         scale: 1,
  //         backgroundColor: "#FD2C2A",
  //         duration: 0.8,
  //         ease: "power3.out",
  //       });

  //       gsap.to(canvas, {
  //         opacity: 1,
  //         pointerEvents: "auto",
  //         duration: 0.5,
  //         delay: 0.1,
  //         ease: "power2.out",
  //       });
  //     } else {
  //       gsap.to(canvas, {
  //         opacity: 0,
  //         pointerEvents: "none",
  //         duration: 0.25,
  //         ease: "power2.out",
  //       });

  //       gsap.to(growing, {
  //         scale: 0,
  //         duration: 0.75,
  //         ease: "power3.out",
  //       });
  //     }

  //     // update locomotive after canvas anim changes
  //     const t = setTimeout(() => {
  //       if (locoRef.current) locoRef.current.update();
  //     }, 300);

  //     return () => clearTimeout(t);
  //   }, [showCanvas]);

  //   // ✅ Canvas Trigger Handler
  //   const handleToggleCanvas = (e) => {
  //     const x = e.clientX;
  //     const y = e.clientY;

  //     gsap.set(growingRef.current, {
  //       left: x,
  //       top: y,
  //       xPercent: -50,
  //       yPercent: -50,
  //       scale: 0,
  //     });

  //     setShowCanvas((prev) => !prev);
  //   };

  //   return (
  //     <>
  //     <CustomCursor />
  //       {/* ✅ ALWAYS FIXED NAVBAR */}
  //       <div className="fixed top-0 left-0 w-full z-[9999]" data-scroll-ignore>
  //         <Navbar />
  //       </div>

  //       {/* ✅ LOCOMOTIVE SCROLL CONTAINER */}
  //       <div
  //         ref={containerRef}
  //         data-scroll-container
  //         className="w-full overflow-x-hidden relative"
  //       >
  //         {/* ✅ Growing Circle */}
  //         <div ref={growingRef} className="Growing"></div>

  //         {/* ✅ SECTION 1 */}
  //         <section className="w-full min-h-screen relative" data-scroll-section>
  //           <div
  //             ref={canvasRef}
  //             className="absolute inset-0 z-[0] opacity-0 pointer-events-none"
  //           >
  //             {Data[0]?.map((canvasData, j) => (
  //               <Canvas key={j} details={canvasData} />
  //             ))}
  //           </div>

  //           <div className="w-full h-screen relative z-[2]">
  //             <Home onShowCanvas={handleToggleCanvas} />
  //           </div>
  //         </section>

  //         {/* ✅ SECTION 2 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           {Data[1].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <div className="h-screen relative z-[2]">
  //             <Story />
  //           </div>
  //         </section>

  //         {/* ✅ SECTION 3 */}
  //         <section
  //           className="w-full relative min-h-screen mt-[17vw]"
  //           data-scroll-section
  //         >
  //           <Project />
  //         </section>

  //         {/* ✅ SECTION 4 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           {Data[3].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <Video />
  //         </section>

  //         {/* ✅ SECTION 5 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           {Data[3].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <div className="relative z-[2]">
  //             <Chilli />
  //           </div>
  //         </section>

  //         {/* ✅ SECTION 6 */}
  //         <section
  //           className="w-full relative min-h-screen mt-[50vw]"
  //           data-scroll-section
  //         >
  //           <ChilliProduct />
  //         </section>

  //         {/* ✅ SECTION 7 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           <FeedBack />
  //         </section>

  //         {/* ✅ SECTION 8 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           {Data[4].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <Image />
  //         </section>

  //         {/* ✅ SECTION 9 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           {Data[1].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <div className="relative z-[2]">
  //             <ImgInfo />
  //           </div>
  //         </section>

  //         {/* ✅ SECTION 10 */}
  //         <section className="w-full relative min-h-screen" data-scroll-section>
  //           {Data[3].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <div className="relative z-[2]">
  //             <Gusa />
  //           </div>
  //         </section>

  //         {/* ✅ SECTION 11 */}
  //         <section
  //           className="w-full relative min-h-screen overflow-hidden"
  //           data-scroll-section
  //         >
  //           {Data[5].map((canvasData, j) => (
  //             <Canvas key={j} details={canvasData} />
  //           ))}
  //           <div className="relative z-[2]">
  //             <Footer />
  //           </div>
  //         </section>
  //       </div>
  //     </>
  //   );
  // };

  // export default App;
