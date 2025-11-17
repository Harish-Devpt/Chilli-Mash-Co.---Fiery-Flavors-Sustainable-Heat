import { useState, useEffect, useRef } from "react";
import { Moon, Sun, Music } from "lucide-react";

export default function Navbar() {
  const [isSun, setIsSun] = useState(true);
  const [isMusicActive, setIsMusicActive] = useState(false);
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
  const [onLoadAnim, setOnLoadAnim] = useState(true);
  const lastScroll = useRef(0);

  const hasInitializedMusic = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => setOnLoadAnim(false), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.transition =
      "background-color 0.6s ease, color 0.6s ease";
    if (isSun) {
      document.body.style.backgroundColor = "#fffafa";
      document.body.style.color = "#111827";
    } else {
      document.body.style.backgroundColor = "#141414";
      document.body.style.color = "#f9fafb";
    }
  }, [isSun]);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll.current + 10) setIsHiddenOnScroll(true);
      else if (current < lastScroll.current - 10) setIsHiddenOnScroll(false);
      lastScroll.current = current;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => window.location.reload();

  useEffect(() => {
    const handleGlobalClick = () => {
      if (!hasInitializedMusic.current) {
        hasInitializedMusic.current = true;
        setIsMusicActive(true);
        window.dispatchEvent(
          new CustomEvent("music-toggle", { detail: { turnOn: true } })
        );
      }
    };
    window.addEventListener("click", handleGlobalClick, { once: true });
    return () => window.removeEventListener("click", handleGlobalClick);
  }, []);

  const handleMusicClick = () => {
    setIsMusicActive((prev) => {
      const next = !prev;
      window.dispatchEvent(
        new CustomEvent("music-toggle", { detail: { turnOn: next } })
      );
      return next;
    });
  };

  return (
    <div
      className={`
        fixed top-0 left-0 w-full z-[9999]
        transition-transform duration-500 ease-out
        ${onLoadAnim ? "-translate-y-full" : ""}
        ${!onLoadAnim && (isHiddenOnScroll ? "-translate-y-full" : "translate-y-0")}
        ${isSun
          ? "text-gray-900"
          : "text-white border-white/20 bg-[rgba(255,255,255,0.08)]"}
        flex items-center justify-between 
        px-8 py-2 shadow-md select-none border-b

        max-md:px-4 max-md:py-2
      `}
      data-scroll-ignore
    >
      {/* LEFT — LOGO */}
      <div className="flex items-center gap-[5vw] max-md:gap-4">
        <button
          onClick={handleLogoClick}
          className="cursor-pointer hover:opacity-80 transition"
        >
          <img
            src="https://chillimashcompany.com/cdn/shop/files/hp-logoArtboard_1_4x_34f94277-70b6-4dd0-98f3-c88dec9d50a2.png?v=1691616315&width=600"
            alt="Logo"
            className="w-[10vw] h-10 object-contain
                       max-md:w-[28vw] max-md:h-8"
          />
        </button>
      </div>

      {/* RIGHT — ICONS */}
      <div className="flex items-center gap-6 max-md:gap-3">
        <button
          onClick={() => setIsSun(!isSun)}
          className={`w-16 h-8 max-md:w-12 max-md:h-6
            flex items-center border rounded-full cursor-pointer p-1 
            transition-all duration-300 hover:scale-105 active:scale-95 
            ${isSun ? "border-yellow-400 bg-yellow-100" : "border-white/40 bg-white/10"}`}
        >
          <div
            className={`w-6 h-6 max-md:w-4 max-md:h-5
              flex items-center justify-center rounded-full shadow-md transform 
              transition-transform duration-300 ease-in-out
              ${isSun ? "translate-x-8 max-md:translate-x-6 bg-white" : "translate-x-0 bg-gray-700"}`}
          >
            {isSun ? (
              <Sun size={16} className="max-md:w-3 max-md:h-3 text-yellow-500" />
            ) : (
              <Moon size={16} className="max-md:w-3 max-md:h-3 text-white" />
            )}
          </div>
        </button>

        {/* Music Toggle */}
        <button
          onClick={handleMusicClick}
          className={`p-2 max-md:p-1 rounded-full border transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 
            ${isSun ? "border-gray-400 hover:bg-gray-200" : "border-white/30 hover:bg-white/10"} 
            ${isMusicActive ? "bg-blue-500/60 text-white" : ""}`}
        >
          <Music size={22} className="max-md:w-4 max-md:h-4" />
        </button>
      </div>
    </div>
  );
}




















// import { useState, useEffect, useRef } from "react";
// import { Moon, Sun, Music } from "lucide-react";

// export default function Navbar() {
//   const [isSun, setIsSun] = useState(true);
//   const [isMusicActive, setIsMusicActive] = useState(false);
//   const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
//   const [onLoadAnim, setOnLoadAnim] = useState(true);
//   const lastScroll = useRef(0);
//   const skipNextGlobalClick = useRef(false);
//   const hasActivatedOnce = useRef(false); // ✅ new flag

//   // ✅ ENTRY ANIMATION
//   useEffect(() => {
//     const timer = setTimeout(() => setOnLoadAnim(false), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   // ✅ THEME COLORS
//   useEffect(() => {
//     document.body.style.transition = "background-color 0.6s ease, color 0.6s ease";
//     if (isSun) {
//       document.body.style.backgroundColor = "#fffafa";
//       document.body.style.color = "#111827";
//     } else {
//       document.body.style.backgroundColor = "#141414";
//       document.body.style.color = "#f9fafb";
//     }
//   }, [isSun]);

//   // ✅ NAVBAR SCROLL BEHAVIOR
//   useEffect(() => {
//     const handleScroll = () => {
//       const current = window.scrollY;
//       if (current > lastScroll.current + 10) setIsHiddenOnScroll(true);
//       else if (current < lastScroll.current - 10) setIsHiddenOnScroll(false);
//       lastScroll.current = current;
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleLogoClick = () => window.location.reload();

//   // ✅ GLOBAL CLICK (triggers music only once)
//   useEffect(() => {
//     const handleGlobalClick = () => {
//       if (skipNextGlobalClick.current) {
//         skipNextGlobalClick.current = false;
//         return;
//       }

//       // only turn ON music for the *first ever* global click
//       if (!hasActivatedOnce.current) {
//         setIsMusicActive(true);
//         hasActivatedOnce.current = true;
//       }
//     };

//     window.addEventListener("click", handleGlobalClick);
//     return () => window.removeEventListener("click", handleGlobalClick);
//   }, []);

//   // ✅ MUSIC BUTTON CLICK
//   const handleMusicClick = (e) => {
//     setIsMusicActive((prev) => !prev);
//     skipNextGlobalClick.current = true;

//     // simulate a click for custom cursor logic
//     const evt = new MouseEvent("click", { bubbles: true });
//     window.dispatchEvent(evt);
//   };

//   return (
//     <div
//       className={`fixed top-0 left-0 w-full z-[9999] transition-transform duration-500 ease-out
//       ${onLoadAnim ? "-translate-y-full" : ""}
//       ${!onLoadAnim && (isHiddenOnScroll ? "-translate-y-full" : "translate-y-0")}
//       ${isSun
//         ? "text-gray-900 border-gray-300"
//         : "text-white border-white/20 bg-[rgba(255,255,255,0.08)]"}
//       flex items-center justify-between px-8 py-2 shadow-md select-none border-b`}
//       data-scroll-ignore
//     >
//       {/* LEFT */}
//       <div className="flex items-center gap-[5vw]">
//         <button
//           onClick={handleLogoClick}
//           className="cursor-pointer hover:opacity-80 transition"
//         >
//           <img
//             src="https://chillimashcompany.com/cdn/shop/files/hp-logoArtboard_1_4x_34f94277-70b6-4dd0-98f3-c88dec9d50a2.png?v=1691616315&width=600"
//             alt="Logo"
//             className="w-[10vw] h-10 object-contain"
//           />
//         </button>
//       </div>

//       {/* RIGHT */}
//       <div className="flex items-center gap-6">
//         {/* THEME TOGGLE */}
//         <button
//           onClick={() => setIsSun(!isSun)}
//           className={`w-16 h-8 flex items-center border rounded-full cursor-pointer p-1 
//           transition-all duration-300 hover:scale-105 active:scale-95 
//           ${isSun ? "border-yellow-400 bg-yellow-100" : "border-white/40 bg-white/10"}`}
//         >
//           <div
//             className={`w-6 h-6 flex items-center justify-center rounded-full shadow-md transform 
//             transition-transform duration-300 ease-in-out
//             ${isSun ? "translate-x-8 bg-white" : "translate-x-0 bg-gray-700"}`}
//           >
//             {isSun ? <Sun size={16} className="text-yellow-500" /> : <Moon size={16} className="text-white" />}
//           </div>
//         </button>

//         {/* MUSIC ICON */}
//         <button
//           onClick={handleMusicClick}
//           className={`p-2 rounded-full border transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 
//           ${isSun ? "border-gray-400 hover:bg-gray-200" : "border-white/30 hover:bg-white/10"} 
//           ${isMusicActive ? "bg-blue-500/60 text-white" : ""}`}
//         >
//           <Music size={22} />
//         </button>
//       </div>
//     </div>
//   );
// }
