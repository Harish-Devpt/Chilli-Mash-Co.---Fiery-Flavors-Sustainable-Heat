import React from "react";
import { gsap } from "gsap";

const Footer = () => {

  const scrollToTop = () => {
    if (window.locoScroll) {
      window.locoScroll.scrollTo(0, {
        duration: 800,
        easing: [0.25, 0.0, 0.35, 1.0],
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full h-screen relative flex overflow-hidden">
      <div>
        <h1 className="text-[6.8vw] md:text-[2vw] font-medium pl-[7vw] -pt-[1vw] md:pt-[8vw] w-full md:w-[35vw]">
          Pssst. Looking for something spicy?
        </h1>

        <p className="text-[5.4vw] md:text-[1vw] font-medium pl-[5vw] md:pl-[10vw] pt-[10vw] md:pt-[2vw] w-full md:w-[40vw] leading-[6vw] md:leading-[1.5vw] mb-[10vw] md:mb-[5vw] ">
          Find the floating adjuma pepper or click the big red button below to
          unlock our fiery alter ego. Be warned, it’s hot in there! Don’t forget
          to turn on your sound.
        </p>

        <div className="absolute left-0 w-full border-b-[0.1vw]"></div>

        <div className="flex items-center gap-3">
          <div className="w-[20vw] md:w-[4vw] h-[20vw] md:h-[4vw] ml-[3.5vw] md:ml-[3vw] mt-[5vw] md:mt-[1vw]">
            <img
              className="w-full h-full object-cover"
              src="/logo.png"
              alt="Chilli Mash Logo"
            />
          </div>
          <h1 className="text-[6vw] md:text-[1.6vw] mt-[4vw] md:mt-[1vw]">Chilli Mash Co.</h1>
        </div>

        <p className="ml-[7vw] md:ml-[3.6vw] mt-[3vw] md:mt-[1vw] text-[7vw] md:text-[1.2vw] md:w-[30vw] tracking-tight leading-[6vw] md:leading-[1.5vw]">
          Bringing you vibrant flavours with our source-to-sauce supply chain.
        </p>

        <div className="flex gap-[4vw] md:gap-[1.9vw] ml-[9vw] md:ml-[4vw] mt-[7vw] md:mt-[1.3vw] pb-[2vw] md:pb-[0.6vw]">
          <a
            className="text-[5vw] md:text-[1.2vw]"
            href="https://www.instagram.com/chillimashco"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            className="text-[5vw] md:text-[1.2vw]"
            href="https://www.facebook.com/chillimashco"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
          <a
            className="text-[5vw] md:text-[1.2vw]"
            href="https://www.linkedin.com/company/chilli-mash-company-ltd/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <div className="border-b-[0.1vw] w-[80vw] md:w-[22vw] ml-[5.2vw] md:ml-[3.4vw]" />

        <div className="flex flex-col ml-[6vw] md:ml-[3.6vw] mt-[3vw] md:mt-[1vw]  text-[5.5vw] md:text-[1vw] md:w-[22vw] tracking-tight leading-[10vw] md:leading-[2vw]">
          <a href="tel:+442392000458">+44 2392 000 458</a>
          <a href="mailto:hello@chillimashcompany.com">
            hello@chillimashcompany.com
          </a>
          <p className="leading-[6vw] md:leading-[1vw]">
            Unit 1 & 4 Hilsea Industrial Estate, Limberline Rd, Portsmouth, PO3
            5JW
          </p>
        </div>
      </div>

      <div className="absolute bottom-[25vw] md:bottom-[7vw] left-[1vw] md:left-[55vw] flex gap-[2vw]">
        <a
          href="https://chillimashcompany.com/policies/privacy-policy"
          className=" text-[4vw] md:text-[1.1vw] px-[2vw] md:px-[1.5vw] py-[0.7vw] md:py-[0.5vw] rounded-full border border-black 
                 hover:bg-black hover:text-white hover:border-white 
                 transition-all duration-500"
        >
          Privacy Policy
        </a>

        <a
          href="https://chillimashcompany.com/policies/terms-of-service"
          className="text-[4vw] md:text-[1.1vw] px-[2vw] md:px-[1.5vw] py-[0.7vw] md:py-[0.5vw] rounded-full border border-black 
                 hover:bg-black hover:text-white hover:border-white 
                 transition-all duration-500"
        >
          Terms & Conditions
        </a>

        <button
          onClick={scrollToTop}
          className="text-[4vw] md:text-[1.1vw] px-[2vw] md:px-[1.5vw] py-[0.7vw] md:py-[0.5vw] rounded-full border border-black 
                 hover:bg-black hover:text-white hover:border-white 
                 transition-all duration-500 cursor-pointer"
        >
          Back to Top
        </button>
      </div>

      <div
        className="
          absolute bottom-[1vw] left-1/2 -translate-x-1/2
          max-md:w-full max-md:left-1/2 max-md:-translate-x-1/2 max-md:text-center max-md:bottom-[5vw]
        "
      >
        <h1 className="text-[1.2vw] max-md:text-[4vw]">
          © Copyright - Chilli Mash Company 2025
        </h1>
      </div>
    </footer>
  );
};

export default Footer;



































// import React, { useRef, useEffect } from "react";
// import { gsap } from "gsap";

// const Footer = () => {
//   const btnRef = useRef(null);

//   useEffect(() => {
//     const btn = btnRef.current;
//     const bg = btn.querySelector(".btn-bg");

//     const onEnter = (e) => {
//       const rect = btn.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;

//       gsap.set(bg, { left: x, top: y, xPercent: -50, yPercent: -50 });
//       gsap.to(bg, { scale: 4, duration: 0.4, ease: "linear" });
//       gsap.to(btn, { scale: 1.08, duration: 0.4, ease: "power2.out" });
//     };

//     const onLeave = (e) => {
//       const rect = btn.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;

//       gsap.set(bg, { left: x, top: y, xPercent: -50, yPercent: -50 });
//       gsap.to(bg, { scale: 0, duration: 0.6, ease: "power3.inOut" });
//       gsap.to(btn, { scale: 1, duration: 0.4, ease: "power2.inOut" });
//     };

//     btn.addEventListener("mouseenter", onEnter);
//     btn.addEventListener("mouseleave", onLeave);

//     return () => {
//       btn.removeEventListener("mouseenter", onEnter);
//       btn.removeEventListener("mouseleave", onLeave);
//     };
//   }, []);

//   // ✅ Supports LocomotiveScroll + Native Smooth Scroll
//   const scrollToTop = () => {
//     if (window.locoScroll) {
//       window.locoScroll.scrollTo(0, {
//         duration: 800,
//         easing: [0.25, 0.0, 0.35, 1.0],
//       });
//     } else {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   return (
//     <footer className="w-full h-screen relative flex overflow-hidden">
//       <div>
//         <h1 className="text-[2vw] font-medium pl-[7vw] pt-[8vw] w-[35vw]">
//           Pssst. Looking for something spicy?
//         </h1>

//         <p className="text-[1vw] font-medium pl-[7vw] pt-[2vw] w-[40vw] leading-[1.5vw] mb-[5vw] ">
//           Find the floating adjuma pepper or click the big red button below to
//           unlock our fiery alter ego. Be warned, it’s hot in there! Don’t forget
//           to turn on your sound.
//         </p>

//         {/* ✅ RED BUTTON NOW SCROLLS TO TOP */}
//         {/* <button
//           ref={btnRef}
//           onClick={scrollToTop}   // ✅ Added
//           className="relative overflow-hidden text-[1.5vw] uppercase font-medium px-[1.3vw] py-[0.4vw] ml-[9vw] mt-[2vw] mb-[4vw] bg-[#fd2c2a] rounded-full cursor-pointer"
//         >
//           <span
//             className="btn-bg absolute w-[10vw] h-[10vw] bg-white rounded-full scale-0"
//             style={{ transformOrigin: "center center" }}
//           ></span>

//           <span className="relative z-10 text-black flex flex-col items-center">
//             Bring the heat!
//             <span className="block mt-[0.1vw] w-[12vw] h-[0.1vw] bg-black/20 transition-all duration-500 ease-out"></span>
//           </span>
//         </button> */}

//         <div className="absolute left-0 w-full border-b-[0.1vw]"></div>

//         <div className="flex items-center gap-3">
//           <div className="w-[4vw] h-[4vw] ml-[3vw] mt-[1vw]">
//             <img
//               className="w-full h-full object-cover"
//               src="/logo.png"
//               alt="Chilli Mash Logo"
//             />
//           </div>
//           <h1 className="text-[1.6vw] mt-[1vw]">Chilli Mash Co.</h1>
//         </div>

//         <p className="ml-[3.6vw] mt-[1vw] text-[1.2vw] w-[30vw] tracking-tight leading-[1.5vw]">
//           Bringing you vibrant flavours with our source-to-sauce supply chain.
//         </p>

//         <div className="flex gap-[1.9vw] ml-[4vw] mt-[1.3vw] pb-[0.6vw]">
//           <a
//             className="text-[1.2vw]"
//             href="https://www.instagram.com/chillimashco"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Instagram
//           </a>
//           <a
//             className="text-[1.2vw]"
//             href="https://www.facebook.com/chillimashco"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Facebook
//           </a>
//           <a
//             className="text-[1.2vw]"
//             href="https://www.linkedin.com/company/chilli-mash-company-ltd/"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             LinkedIn
//           </a>
//         </div>

//         <div className="border-b-[0.1vw] w-[22vw] ml-[3.4vw]" />

//         <div className="flex flex-col ml-[3.6vw] mt-[1vw] text-[1vw] w-[22vw] tracking-tight leading-[2vw]">
//           <a href="tel:+442392000458">+44 2392 000 458</a>
//           <a href="mailto:hello@chillimashcompany.com">
//             hello@chillimashcompany.com
//           </a>
//           <p className="leading-[1vw]">
//             Unit 1 & 4 Hilsea Industrial Estate, Limberline Rd, Portsmouth, PO3
//             5JW
//           </p>
//         </div>
//       </div>

//       {/* Bottom Buttons */}
//       <div className="absolute bottom-[7vw] left-[55vw] flex gap-[2vw]">
//   <a
//     href="https://chillimashcompany.com/policies/privacy-policy"
//     className="text-[1.1vw] px-[1.5vw] py-[0.5vw] rounded-full border border-black 
//                hover:bg-black hover:text-white hover:border-white 
//                transition-all duration-500"
//   >
//     Privacy Policy
//   </a>

//   <a
//     href="https://chillimashcompany.com/policies/terms-of-service"
//     className="text-[1.1vw] px-[1.5vw] py-[0.5vw] rounded-full border border-black 
//                hover:bg-black hover:text-white hover:border-white
//                transition-all duration-500"
//   >
//     Terms & Conditions
//   </a>

//   <button
//     onClick={scrollToTop}
//     className="text-[1.1vw] px-[1.5vw] py-[0.5vw] rounded-full border border-black 
//                hover:bg-black hover:text-white hover:border-white
//                transition-all duration-500 cursor-pointer"
//   >
//     Back to Top
//   </button>
// </div>

//       {/* Copyright */}
//       <div className="absolute bottom-[1vw] left-1/2 -translate-x-1/2">
//         <h1 className="text-[1.2vw]">© Copyright - Chilli Mash Company 2025</h1>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
