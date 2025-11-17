import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Product = () => {
  const marqueeRef = useRef(null);

  const products = [
    {
      id: 1,
      img: "https://chillimashcompany.com/cdn/shop/files/chipotle-in-adobo-paste-190g-chilli-mash-co-world-flavours-collection-345725.jpg?v=1739529470&width=1100",
      name: "Chipotle In Adobo Paste | 190g | Chilli Mash Co. | World Flavours Collection",
      link: "https://chillimashcompany.com/products/chipotle-in-adobo-paste-190g-chilli-mash-company",
    },
    {
      id: 2,
      img: "https://chillimashcompany.com/cdn/shop/files/sticky-teriyaki-bbq-sauce-250g-chilli-mash-co-bold-fermented-flavour-157751.jpg?v=1739529472&width=1100",
      name: "Sticky Teriyaki BBQ Sauce | 250g | Chilli Mash Co. | Bold Fermented Flavour",
      link: "https://chillimashcompany.com/products/sticky-teriyaki-bbq-sauce-250g-chilli-mash-co-bold-fermented-flavour",
    },
    {
      id: 3,
      img: "https://chillimashcompany.com/cdn/shop/files/carolina-reaper-chilli-ketchup-250ml-chilli-mash-co-325997.jpg?v=1753702187&width=1100",
      name: "Carolina Reaper Chilli Ketchup | 250g | Chilli Mash Co. | Blazing Heat & Endless Flavour",
      link: "https://chillimashcompany.com/products/carolina-reaper-chilli-ketchup-or-chilli-mash-company-or-250ml",
    },
    {
      id: 4,
      img: "https://chillimashcompany.com/cdn/shop/files/carolina-reaper-hot-chilli-sauce-150ml-chilli-mash-company-720667.jpg?v=1739529431&width=1100",
      name: "Carolina Reaper Hot Sauce | 150ml | Chilli Mash Co. | Fiery Heat & Endless Flavour",
      link: "https://chillimashcompany.com/products/carolina-reaper-hot-chilli-sauce-or-100ml-or-chilli-mash-company",
    },
    {
      id: 5,
      img: "https://chillimashcompany.com/cdn/shop/files/scotch-bonnet-fermented-chilli-mash-1kg-gusa-only-the-best-524486.jpg?v=1739529470&width=1100",
      name: "Scotch Bonnet Fermented Chilli Mash | 1kg or 10kg or 20kg | Gusa By Chilli Mash Co.",
      link: "https://chillimashcompany.com/products/scotch-bonnet-barrel-fermented-chilli-mash-gusa-only-the-best",
    },
  ];

  useEffect(() => {
    const marquee = marqueeRef.current;
    marquee.innerHTML += marquee.innerHTML;

    gsap.to(marquee, {
      xPercent: -50,
      ease: "linear",
      duration: 40,
      repeat: -1,
    });
  }, []);

  return (
    <div className="w-full h-screen relative flex flex-col items-center justify-center">

      {/* Heading */}
      <h1
        className="
          absolute 
          text-[12vw] sm:text-[7vw] md:text-[6vw] lg:text-[5vw] 
          uppercase top-[6vw] md:top-[1vw] 
          font-bold tracking-tight
        "
      >
        Product
      </h1>

      <div className="w-full overflow-x-hidden mt-[1vw] sm:mt-[20vw] md:mt-[10vw]">
        <div
          ref={marqueeRef}
          className="flex gap-[10vw] sm:gap-[8vw] md:gap-[5vw] w-max py-7 pb-10"
        >
          {products.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                min-w-[30vw] sm:min-w-[40vw] md:min-w-[25vw] lg:min-w-[15vw] 
                bg-[#969697]/40 shadow-lg rounded-2xl
                flex flex-col items-center justify-between 
                p-5 
                hover:scale-[1.06] hover:z-20 transition-transform duration-500 
                ease-[cubic-bezier(0.25,1,0.5,1)]
              "
              style={{ transformOrigin: "center bottom" }}
            >
              <img
                src={item.img}
                alt={item.name}
                className="
                  w-[40vw] h-[55vw]
                  sm:w-[35vw] sm:h-[40vw]
                  md:w-[20vw] md:h-[25vw]
                  lg:w-[12vw] lg:h-[15vw]
                  object-cover rounded-xl
                "
              />
              <p
                className="
                  mt-5 
                  text-[3vw] sm:text-[2.5vw] md:text-lg 
                  font-semibold 
                  w-[40vw] sm:w-[30vw] md:w-[20vw] lg:w-[11vw]
                  text-center leading-tight
                "
              >
                {item.name}
              </p>
            </a>
          ))}
        </div>
      </div>


      <a
        href="https://chillimashcompany.com/collections/all"
        target="_blank"
        rel="noopener noreferrer"
        className="
          mt-[10vw] md:mt-[1vw] mb-[1vw]
          px-10 py-3 
          rounded-full 
          border-2 border-transparent 
          hover:border-black hover:bg-red-700 
          hover:text-white hover:scale-110 
          transition-all duration-500 
          ease-[cubic-bezier(0.25,1,0.5,1)] shadow-lg 
          text-[4vw] sm:text-[3vw] md:text-[2vw]
        "
      >
        View All Products
      </a>
    </div>
  );
};

export default Product;
