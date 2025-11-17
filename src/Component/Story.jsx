import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Story = () => {
    const textRef = useRef(null);
    const paraRef = useRef(null);
    const rotateParaRef = useRef(null);

    useEffect(() => {
        const textEl = textRef.current;
        const paraEl = paraRef.current;
        const rotateParaEl = rotateParaRef.current;

        // Heading Animation
        gsap.fromTo(
            textEl,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: textEl,
                    start: "top 80%",
                    end: "top 50%",
                    scrub: true,
                },
                duration: 1.5,
                ease: "power2.out",
            }
        );

        // Paragraph Animation
        gsap.fromTo(
            paraEl,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: paraEl,
                    start: "top 85%",
                    end: "top 55%",
                    scrub: true,
                },
                duration: 1.4,
                ease: "power2.out",
            }
        );

        // Second paragraph fade/slide
        gsap.fromTo(
            rotateParaEl,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: rotateParaEl,
                    start: "top 85%",
                    end: "top 50%",
                    scrub: true,
                },
                duration: 1.6,
                ease: "power3.out",
            }
        );
    }, []);

    return (
        <div
            className="
                w-full relative

                /* MOBILE ONLY */
                flex flex-col px-[5vw] py-[20vw]

                /* DESKTOP ORIGINAL INTACT */
                md:flex md:flex-row md:h-[66.7vw] md:px-0 md:py-0
            "
        >

            {/* LEFT SIDE — NUMBER + TITLE */}
            <div
                className="
                    flex items-center gap-2

                    /* MOBILE */
                    mb-[12vw]

                    /* DESKTOP ORIGINAL ABSOLUTE */
                    md:absolute md:left-[15vw] md:top-[12vw] md:mb-0
                "
            >
                <h1 className="text-[8vw] md:text-[2vw]">01</h1>

                <div className="h-[0.1vw] bg-orange-500 w-[5vw] md:w-[1.3vw]"></div>

                <h1 className="text-[4vw] md:text-[1.3vw] tracking-tight">
                    A JOURNEY BORN OF SURVIVAL
                </h1>
            </div>

            {/* RIGHT SIDE CONTENT */}
            <div
                className="
                    /* MOBILE */
                    w-full

                    /* DESKTOP ORIGINAL ABSOLUTE */
                    md:absolute md:w-[30vw] md:right-[12vw] md:top-[10vw]
                "
            >

                {/* MAIN TEXT */}
                <h1
                    ref={textRef}
                    className="
                        font-bold text-left

                        /* MOBILE */
                        text-[4vw] leading-[5vw]

                        /* DESKTOP ORIGINAL */
                        md:text-[1.2vw] md:leading-[1.3vw]
                    "
                >
                    In 1994, during the Genocide Against the Tutsi in Rwanda, Stephanie
                    Kayirangwa, aged just 10, survived immense trauma. On April 9th, she
                    was evacuated to Europe — a twist of fate that would later fuel
                    everything the company stands for. Without this escape, the world
                    would never know the story behind Chilli Mash Co.
                </h1>

                {/* PARAGRAPH */}
                <p
                    ref={paraRef}
                    className="
                        font-light

                        /* MOBILE */
                        mt-[10vw] text-[3.5vw] leading-[5vw]

                        /* DESKTOP ORIGINAL */
                        md:mt-[6vw] md:text-[1vw] md:leading-[1.3vw]
                    "
                >
                    all united by a passion for quality and purpose. Their growth extends
                    beyond borders: they employ local farmers in Rwanda, support peace
                    education programs, and champion ethical trade under the UN Global
                    Compact principles.
                </p>

                {/* BORDER SECTION */}
                <div
                    className="
                        border-t border-b relative

                        /* MOBILE */
                        w-full mt-[12vw] py-[12vw]

                        /* DESKTOP ORIGINAL ABSOLUTE */
                        md:w-[99.2vw] md:h-[23vw] md:absolute md:-left-[57.2vw] md:mt-[7vw] md:py-0
                    "
                >

                    <h1
                        className="
                            uppercase tracking-tight

                            /* MOBILE */
                            text-[5vw] mb-[5vw]

                            /* DESKTOP ORIGINAL */
                            md:absolute md:text-[1.6vw] md:left-[15vw] md:top-[4vw]
                        "
                    >
                        From Kitchen To Company
                    </h1>

                    <p
                        ref={rotateParaRef}
                        className="
                            uppercase font-medium tracking-tight

                            /* MOBILE */
                            text-[3.5vw] leading-[5vw]

                            /* DESKTOP ORIGINAL */
                            md:absolute md:text-[1.3vw] md:leading-[2vw] md:left-[10vw] md:top-[9vw] md:w-[77vw]
                        "
                    >
                        In 2016, Steph and Natt joined forces with another sauce creator,
                        Mushemi Fire, officially founding Chilli Mash Company Ltd. Not long
                        after, direct RwandAir flights to the UK were launched, swiftly
                        strengthening trade links. Their ambitions expanded beyond sauce.
                        They aspired to build a fully traceable, vertical supply chain from
                        Rwandan fields to Portsmouth’s fermenting vats. Within five years,
                        they managed to grow the majority of their chillies in Rwanda,
                        supplemented only as needed from other countries.
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Story;
