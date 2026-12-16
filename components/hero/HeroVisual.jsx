// import Image from "next/image";

// const orbitCards = [
//     {
//         id: "client-rating",
//         src: "/images/heroTopleft.png",
//         alt: "5 star client rating",
//         width: 210,
//         height: 115,
//         startAngle: "-135deg",
//         sizeClass: "w-24 sm:w-32 lg:w-37.5",
//     },
//     {
//         id: "engagement",
//         src: "/images/heroBottomleft.png",
//         alt: "40% increased engagement",
//         width: 210,
//         height: 100,
//         startAngle: "-165deg",
//         sizeClass: "w-28 sm:w-40 lg:w-[210px]",
//     },
//     {
//         id: "projects-shipped",
//         src: "/images/heroTopRight.png",
//         alt: "12 projects shipped this quarter",
//         width: 210,
//         height: 115,
//         startAngle: "-45deg",
//         sizeClass: "w-28 sm:w-36 lg:w-[210px]",
//     },
//     {
//         id: "fintech-dashboard",
//         src: "/images/heroButtomRight.png",
//         alt: "Fintech dashboard live analytics +18.4%",
//         width: 300,
//         height: 115,
//         startAngle: "-12deg",
//         sizeClass: "w-32 sm:w-48 lg:w-[270px]",
//     },
// ];

// const HeroVisual = () => {
//     return (
//         <div className="relative z-10 mt-zintra-11 sm:mt-zintra-13 lg:mt-zintra-14 flex justify-center items-end">
//             {/* Concentric Rings Background */}
//             <div className="absolute inset-0 pointer-events-none flex justify-center items-end overflow-visible">
//                 <Image
//                     width={850}
//                     height={850}
//                     src="/images/Ellipses.png"
//                     alt=""
//                     aria-hidden="true"
//                     className="w-[380px] sm:w-[620px] lg:w-[850px] h-auto max-w-none translate-y-1/3 z-0"
//                 />
//             </div>

//             {/* Center Phone + Orbiting Metric Cards */}
//             <div className="relative z-10 w-[260px] sm:w-[370px] lg:w-[460px] flex items-end justify-center">
//                 <Image
//                     src="/images/phone.png"
//                     alt="Zintra product performance dashboard"
//                     width={460}
//                     height={360}
//                     priority
//                     className="relative z-10 block w-full h-auto"
//                 />

//                 {/* Orbit Origin Anchored Near Phone Base */}
//                 <div
//                     aria-hidden="true"
//                     className="pointer-events-none absolute left-1/2 bottom-2 z-20"
//                 >
//                     {orbitCards.map((card) => (
//                         <div
//                             key={card.id}
//                             style={{ "--start-angle": card.startAngle }}
//                             className={`hero-orbit-card absolute left-0 top-0 ${card.sizeClass}`}
//                         >
//                             <Image
//                                 src={card.src}
//                                 alt={card.alt}
//                                 width={card.width}
//                                 height={card.height}
//                                 priority
//                                 className="w-full h-auto drop-shadow-md"
//                             />
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default HeroVisual;


import Image from "next/image";

const HeroVisual = () => {
    return (
        <div className="relative mt-zintra-9 sm:mt-zintra-11 lg:mt-zintra-13 flex justify-center items-center">
            {/* Concentric Ellipses Background */}
            <div className="absolute inset-0 pointer-events-none flex justify-center">
                <Image
                    width={850}
                    height={850}
                    src="/images/Ellipses.png"
                    alt=""
                    aria-hidden="true"
                    className="w-105 sm:w-170 lg:w-212.5 h-auto max-w-none -mt-6 sm:-mt-10 lg:-mt-12 z-0"
                />
            </div>

            {/* Main Phone + Corner Badges */}
            <div className="relative z-10 w-70 sm:w-95 lg:w-115 flex items-center justify-center">
                <Image
                    src="/images/phone.png"
                    alt="Zintra product showcase"
                    width={460}
                    height={360}
                    priority
                    className="w-full h-auto"
                />

                {/* Top-Left Card */}
                <Image
                    src="/images/heroTopleft.png"
                    alt=""
                    aria-hidden="true"
                    width={210}
                    height={115}
                    priority
                    className="absolute -left-6 -top-4 sm:-left-16 sm:-top-6 lg:left-auto lg:right-120 lg:top-0 w-24 sm:w-32 lg:w-37.5 h-auto"
                />

                {/* Bottom-Left Card */}
                <Image
                    src="/images/heroBottomleft.png"
                    alt=""
                    aria-hidden="true"
                    width={210}
                    height={100}
                    className="absolute -left-7 bottom-2 sm:-left-20 sm:bottom-6 lg:-left-70 lg:top-35 lg:bottom-auto w-28 sm:w-40 lg:w-52.5 h-auto"
                />

                {/* Top-Right Card */}
                <Image
                    src="/images/heroTopRight.png"
                    alt=""
                    aria-hidden="true"
                    width={210}
                    height={115}
                    className="absolute -right-6 -top-5 sm:-right-16 sm:-top-6 lg:right-auto lg:left-140 lg:-top-4 w-28 sm:w-36 lg:w-52.5 h-auto"
                />

                {/* Bottom-Right Card */}
                <Image
                    src="/images/heroButtomRight.png"
                    alt=""
                    aria-hidden="true"
                    width={300}
                    height={115}
                    className="absolute -right-7 -bottom-3 sm:-right-24 sm:bottom-4 lg:-right-85 lg:top-40 lg:bottom-auto w-32 sm:w-48 lg:w-75 h-auto"
                />
            </div>
        </div>
    );
};

export default HeroVisual;