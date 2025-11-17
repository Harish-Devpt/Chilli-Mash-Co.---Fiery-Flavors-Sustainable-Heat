import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Feedback = () => {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const [expanded, setExpanded] = useState({});

  const reviews = [
    {
      id: 1,
      name: "Sophie Turner",
      avatar: "https://i.pravatar.cc/150?img=32",
      rating: 5,
      timeAgo: "2 days ago",
      text: "Absolutely love these chilli mashes! The flavor is deep, rich, and perfectly balanced. It’s now a must-have in my kitchen for every meal I make.",
    },
    {
      id: 2,
      name: "Daniel White",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      timeAgo: "3 weeks ago",
      text: "Amazing product! The fermentation really brings out the heat and flavor. I’ve replaced my regular sauces with this one. Highly recommend!",
    },
    {
      id: 3,
      name: "Priya Sharma",
      avatar: "https://i.pravatar.cc/150?img=8",
      rating: 4,
      timeAgo: "2 months ago",
      text: "Great taste but the heat level could be a bit more consistent. Still, it adds a nice kick to any dish I cook. Would definitely buy again!",
    },
    {
      id: 4,
      name: "James Carter",
      avatar: "https://i.pravatar.cc/150?img=56",
      rating: 5,
      timeAgo: "6 months ago",
      text: "The best chilli mash I’ve ever tried. Smooth texture, perfect spice level, and so versatile! Worth every penny. My go-to brand now.",
    },
    {
      id: 5,
      name: "Maya Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=20",
      rating: 5,
      timeAgo: "1 year ago",
      text: "Been using Chilli Mash Co. products for over a year now, and I can confidently say they are top-notch! Amazing quality every single time.",
    },
  ];

 
  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  
  useEffect(() => {
    const marquee = marqueeRef.current;
    const totalWidth = marquee.scrollWidth / 2;
    const setX = gsap.quickSetter(marquee, "x", "px");

    let x = 0;
    let speed = 0.6;
    let isDragging = false;
    let startX = 0;
    let prevX = 0;
    let velocity = 0;
    const dragSpeed = 0.1;

    const wrapX = (value) => ((value % totalWidth) + totalWidth) % totalWidth - totalWidth;

    const loop = () => {
      if (!isDragging) {
        x -= speed;
        x = wrapX(x);
      } else {
        velocity = x - prevX;
        prevX = x;
      }
      setX(x);
      requestAnimationFrame(loop);
    };

    loop();

    const handleDown = (e) => {
      isDragging = true;
      startX = e.touches ? e.touches[0].clientX : e.clientX;
      prevX = x;
      marquee.style.cursor = "grabbing";
    };

    const handleMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const delta = (clientX - startX) * dragSpeed;
      x = wrapX(prevX + delta);
    };

    const handleUp = () => {
      if (!isDragging) return;
      isDragging = false;
      marquee.style.cursor = "grab";
    };

    marquee.addEventListener("mousedown", handleDown);
    marquee.addEventListener("touchstart", handleDown, { passive: true });
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove, { passive: true });
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("touchend", handleUp);

    marquee.style.cursor = "grab";

    return () => {
      marquee.removeEventListener("mousedown", handleDown);
      marquee.removeEventListener("touchstart", handleDown);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("touchend", handleUp);
    };
  }, []);

  const toggleExpand = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 flex flex-col items-center relative overflow-x-hidden"
    >
      {/* HEADING RESPONSIVE */}
      <h1
        className="
          uppercase tracking-tighter 
          text-[8vw] 
          md:text-[5vw] 
          lg:text-[3vw]
          mr-0 md:mr-[20vw] lg:mr-[54vw]
          mt-[6vw] md:mt-[4vw] lg:mt-[3vw]
          mb-[40vw] lg:mb-[10vw]
          text-center md:text-left
        "
      >
        What Our Customers Say
      </h1>

      <div className="relative w-full overflow-visible">
        <div
          ref={marqueeRef}
          className="flex gap-[10vw] md:gap-[6vw] lg:gap-[5vw] w-[200%] will-change-transform select-none"
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="
                bg-[#f1f1f1]
                w-[75vw] md:w-[35vw] lg:w-[20vw]
                min-w-[75vw] md:min-w-[35vw] lg:min-w-[20vw]
                p-6 
                md:p-6 
                rounded-3xl shadow-xl cursor-pointer
              "
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 md:w-10 md:h-10 rounded-full border object-cover"
                />
                <div>
                  <p className="text-base md:text-sm font-semibold text-[#7c7d7d]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#7c7d7d]">{review.timeAgo}</p>
                </div>
              </div>

              <div className="flex items-center mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl md:text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-[3.5vw] md:text-[1.5vw] lg:text-[1vw] text-[#7c7d7d]/90 leading-snug">
                {expanded[review.id] || review.text.length <= 120
                  ? review.text
                  : `${review.text.slice(0, 120)}... `}
                {review.text.length > 120 && (
                  <button
                    onClick={() => toggleExpand(review.id)}
                    className="text-yellow-400 text-sm ml-1 hover:underline"
                  >
                    {expanded[review.id] ? "Show less" : "Show more"}
                  </button>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
