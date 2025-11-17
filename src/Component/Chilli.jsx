import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Chilli = () => {
    const headingRef = useRef(null);
    const paraRef = useRef(null);

    useEffect(() => {
       
        gsap.fromTo(
            headingRef.current,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: "top 80%",
                    end: "top 50%",
                    scrub: false,
                    toggleActions: "play none none reverse",
                },
            }
        );

      
        gsap.fromTo(
            paraRef.current,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.2,
                scrollTrigger: {
                    trigger: paraRef.current,
                    start: "top 85%",  
                    end: "top 60%",
                    scrub: false,
                    toggleActions: "play none none reverse",
                },
            }
        );
    }, []);

    return (
        <div className='w-full h-auto md:h-[110vh] relative flex flex-col md:flex-row'>
          
            <div className='flex gap-2 absolute left-[19vw] top-[12vw] items-center md:left-[15vw] md:top-[12vw]'>
                <h1 className='text-[8vw] md:text-[2vw]'>02</h1>
                <div className='w-[5vw] h-[0.1vw] mt-[0.1vw] bg-orange-500 md:w-[1.3vw]'></div>
                <h1 className='text-[5vw] md:text-[2vw] uppercase tracking-tight'> Chilli Mash</h1>
            </div>

         
            <div className='absolute w-[80vw] right-[10vw] top-[50vw]  md:w-[27vw] md:right-[15vw] md:top-[10vw]'>

               
                <h1
                    ref={headingRef}
                    className='text-[5vw] md:text-[1.2vw] leading-[6.9vw] md:leading-none font-bold text-left opacity-0'
                >
                    Whether you're a hot sauce enthusiast, a professional chef, or a food
                    manufacturer looking for premium-grade ingredients, chilli mash offers
                    a versatile and flavour-rich base that can transform any dish or product.
                </h1>

               
                <p
                    ref={paraRef}
                    className='text-[4vw] md:text-[1vw] font-light mt-[14vw] md:mt-[6vw] leading-[5.1vw] md:leading-[1.3vw] opacity-0'
                >
                    At its core, chilli mash is the purest expression of the chilli pepper —
                    a transformative yet straightforward ingredient made through
                    lacto-fermentation, the same natural process used to craft sourdough,
                    kimchi, and kombucha. Fresh chillies are crushed, salted, and left to
                    ferment slowly under carefully controlled conditions. The result is a
                    deep, complex, living base full of flavour, colour, and aroma — the
                    starting point for truly exceptional hot sauces. This rich, pulpy mash
                    contains the skin, seeds, and juices of the chillies, delivering intense
                    heat and deep flavour.
                </p>
            </div>

         
            <div className='w-full h-full mt-[190vw] md:mt-[90vh]'>

                <div className='w-full flex flex-col md:flex-row justify-between items-center border-t-[0.1vw] pb-[1vw] uppercase'>
                    <h1 className='text-[8vw]  md:text-[4vw] w-full md:w-[50%]  pt-[4vw] md:pt-[1vw] pb-[5vw] md:pb-0 pr-[4vw] text-center font-medium tracking-tighter  leading-[8vw] md:leading-[5vw]'>
                        Harvesting Fresh Chillies
                    </h1>
                    <p className='text-[3.5vw] md:text-[1.4vw] w-full md:w-[47%]  px-[6vw] md:pr-[5vw] text-center font-medium tracking-tighter leading-[3.5vw] md:leading-[1.3vw]'>
                        We work with trusted growers, both locally and internationally, to
                        source premium fresh chillies. Each variety is selected for its
                        unique flavour profile, heat level, and suitability for mash
                        production.
                    </p>
                </div>

                <div className='w-full flex flex-col md:flex-row justify-between items-center border-t-[0.1vw] pb-[1vw] uppercase'>
                    <h1 className='text-[8vw] md:text-[4vw] w-full md:w-[40%] pt-[1vw] text-center font-medium tracking-tighter leading-[10vw] md:leading-[5vw]'>
                        Cleaning and Sorting
                    </h1>
                    <p className='text-[3.5vw] md:text-[1.4vw] w-full  md:w-[45%]  px-[6vw] md:pr-[10vw] pt-[2vw] md:pt-0 pb-[1vw] md:pb-0 text-center font-medium tracking-tighter leading-[3.2vw] md:leading-[1.3vw]'>
                        Chillies are washed, sorted, and quality-checked to ensure only the
                        best fruits are used. Damaged or spoiled chillies are removed.
                    </p>
                </div>

                <div className='w-full flex flex-col md:flex-row justify-between items-center border-t-[0.1vw] pb-[1vw] uppercase'>
                    <h1 className='text-[8vw] md:text-[4vw] w-full md:w-[40%] pt-[1vw] text-center font-medium tracking-tighter leading-[10vw] md:leading-[5vw]'>
                        Crushing and Salting
                    </h1>
                    <p className='text-[3.5vw] md:text-[1.4vw]  w-full  md:w-[46%] px-[6vw] md:pr-[5vw] pt-2 md:pt-0 pb-1 md:pb-0 text-center font-medium tracking-tighter leading-[3.1vw] md:leading-[1.3vw]'>
                        The chillies are crushed into a thick paste and mixed with salt. Salt
                        acts as both a flavour enhancer and a natural preservative,
                        triggering fermentation.
                    </p>
                </div>

                <div className='w-full flex flex-col md:flex-row justify-between items-center border-t-[0.1vw] pb-[2vw] uppercase'>
                    <h1 className='text-[10vw] md:text-[5vw] w-full  md:w-[40%] pt-[1vw] ml-[2.2vw] text-center font-medium tracking-tighter  leading-[12vw] md:leading-[5vw]'>
                        Fermentation
                    </h1>
                    <p className='text-[3.5vw] md:text-[1.4vw]  w-full md:w-[46%] pt-[1.3vw] md:pr-[5vw] px-[6vw] text-center font-medium tracking-tighter  leading-[3.1vw] md:leading-[1.3vw]'>
                        Our chilli mash is fermented for up to several months in airtight
                        containers. Natural bacteria break down the sugars, creating a tangy,
                        complex flavour while improving shelf life.
                    </p>
                </div>

                <div className='w-full flex flex-col md:flex-row justify-between items-center border-t-[0.1vw] border-b-[0.1vw] pb-[1vw] uppercase'>
                    <h1 className='text-[7.8vw] md:text-[5vw]  w-full md:w-[40%] pt-[1vw] ml-1 text-center font-medium tracking-tighter  leading-[12vw] md:leading-[5vw]'>
                        Storage and Packaging
                    </h1>
                    <p className='text-[3.5vw] md:text-[1.4vw] w-full md:w-[46%]  px-[6vw] md:pr-[5vw] pb-3 md:pb-0 text-center font-medium tracking-tighter leading-[3.1vw] md:leading-[1.3vw]'>
                        Once matured, the mash is stored in food-grade containers and can be
                        sold in bulk or used in our signature sauces and condiments.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Chilli;
