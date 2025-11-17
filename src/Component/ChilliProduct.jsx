import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ChilliProduct = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const products = [
    {
      id: 1,
      name: "Hidalgo Serrano Fermented Chilli Mash | 1kg | Gusa by Chilli Mash Co.",
      img: "https://chillimashcompany.com/cdn/shop/files/hidalgo-serrano-fermented-chilli-mash-1kg-gusa-by-chilli-mash-co-1915414.jpg?v=1753702051&width=823",
      link: "https://chillimashcompany.com/products/hidalgo-serrano",
    },
    {
      id: 2,
      name: "Scotch Bonnet Fermented Chilli Mash | 1kg or 10kg or 20kg | Gusa By Chilli Mash Co.",
      img: "https://chillimashcompany.com/cdn/shop/files/scotch-bonnet-fermented-chilli-mash-1kg-gusa-only-the-best-524486.jpg?v=1739529470&width=823",
      link: "https://chillimashcompany.com/products/scotch-bonnet-barrel-fermented-chilli-mash-gusa-only-the-best",
    },
    {
      id: 3,
      name: "Yellow Habanero Fermented Chilli Mash | 1kg | Gusa by Chilli Mash Co.",
      img: "https://chillimashcompany.com/cdn/shop/files/Yellow_habanero_chilli_mash_-_Gusa_Only_The_Best.heic?v=1756212789&width=823",
      link: "https://example.com/scotch",
    },
    {
      id: 4,
      name: "Scotch Bonnet Fermented Chilli Mash | 1kg or 10kg or 20kg | Gusa By Chilli Mash Co.",
      img: "https://chillimashcompany.com/cdn/shop/files/scotch-bonnet-fermented-chilli-mash-1kg-gusa-only-the-best-524486.jpg?v=1739529470&width=823",
      link: "httpschillimashcompany.com/products/scotch-bonnet-barrel-fermented-chilli-mash-gusa-only-the-best",
    },
  ];

  useEffect(() => {
    const cards = cardsRef.current;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen flex flex-col items-center justify-center py-24"
    >
      {/* Header */}
      <div className="text-center mt-[-50vw] md:mt-0 mb-20">
        <h1 className="text-[6.7vw] md:text-[4vw] uppercase font-bold tracking-tighter">
          Our Core Chilli Mashes
        </h1>
        <p className="text-[4vw] md:text-[1.3vw] mt-2">
          Unadulterated Fermented Flavour
        </p>
      </div>

      {/* Product Cards */}
      <div className="flex flex-col md:flex-row justify-center gap-20 md:gap-15 w-full items-center">
        {products.map((item, i) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            ref={(el) => (cardsRef.current[i] = el)}
            className="
              group
              w-[80vw] md:w-[15vw] 
              h-[120vw] md:h-[30vw] 
              bg-[#969697]/40 shadow-lg rounded-3xl 
              flex flex-col items-center justify-between p-6 
              hover:scale-[1.06] hover:z-20 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] 
              relative no-underline will-change-transform
            "
            style={{ transformOrigin: 'center bottom' }}
          >
            <div className="rounded-2xl w-full h-full overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                className="
                  w-full h-full object-cover rounded-xl 
                  transition-transform duration-500 
                  group-hover:scale-110
                "
              />
            </div>

            <p className="mt-2 text-center text-[4vw] md:text-[1vw] font-semibold leading-tight">
              {item.name}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ChilliProduct;
