// import { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";
// import { motion } from "framer-motion";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-fade";
// import { PhoneCall, ArrowRight, ChevronDown } from "lucide-react";
// import Button from "../components/Button";
// import Container from "../components/Container";
// import { HERO_IMAGES } from "../constants/heroImages";
// import { SITE } from "../constants/siteConfig";

// export default function Hero() {
//   const headlineRef = useRef(null);
//   const [activeSlide, setActiveSlide] = useState(0);

//   // GSAP-driven headline reveal: each word rises into place on load,
//   // separate from the Framer Motion timeline used for the rest of the hero.
//   useEffect(() => {
//     const words = headlineRef.current?.querySelectorAll("[data-word]");
//     if (!words?.length) return;

//     gsap.fromTo(
//       words,
//       { y: "110%", opacity: 0 },
//       {
//         y: "0%",
//         opacity: 1,
//         duration: 1,
//         ease: "power4.out",
//         stagger: 0.08,
//         delay: 0.4,
//       }
//     );
//   }, []);

//   const headline = "Building Your Dreams With Precision & Excellence";

//   return (
//     <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-primary">
    
   
//       <Swiper
//         modules={[Autoplay, EffectFade]}
//         effect="fade"
//         fadeEffect={{ crossFade: true }}
//         autoplay={{ delay: 3000, disableOnInteraction: false }}
//         loop
//         speed={1000}
//         onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
//         className="absolute inset-0 h-full w-full "
//       >
//         {HERO_IMAGES.map((image,id) => (
//           <SwiperSlide key={id}>
//             <img
//               src={image.src}
//               alt={image.alt}
//               className="h-full w-full object-cover"
//               loading="eager"
//             />
//           </SwiperSlide>
//         ))}
//       </Swiper>

     
//       <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/40" aria-hidden="true" />
//       <div className="blueprint-grid absolute inset-0 opacity-40" aria-hidden="true" />

   
//       <div className="pointer-events-none absolute inset-0  overflow-hidden" aria-hidden="true">
//         <div className="animate-float absolute left-[8%] top-[22%] h-24 w-24 rounded-2xl border border-secondary/30 bg-secondary/10 backdrop-blur-sm sm:h-32 sm:w-32" />
//         <div className="animate-float-slow absolute right-[10%] top-[16%] h-16 w-16 rotate-45 border border-accent/40 bg-accent/10 sm:h-20 sm:w-20" />
//         <div className="animate-float absolute bottom-[18%] right-[16%] h-20 w-20 rounded-full border border-white/20 bg-white/5" style={{ animationDelay: "1.5s" }} />
//       </div>

//       <Container className="relative z-10 pt-24">
//         <div className="max-w-3xl">
//           <motion.span
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//             className="dim-line inline-block px-4 font-mono-label text-xs font-semibold uppercase tracking-[0.3em] text-secondary"
//           >
//             Est. Engineering &amp; Architectural Consultancy
//           </motion.span>

//           <h1
//             ref={headlineRef}
//             className="mt-6 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
//           >
//             {headline.split(" ").map((word, index) => (
//               <span key={index} className="mr-3 inline-block overflow-hidden align-bottom last:mr-0">
//                 <span data-word className="inline-block">
//                   {word === "Excellence" ? <span className="text-accent">{word}</span> : word}
//                 </span>
//               </span>
//             ))}
//           </h1>

//           <motion.p
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.9 }}
//             className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
//           >
//             Professional construction &amp; architectural consultancy —
//             trusted engineering solutions for residential, commercial &amp;
//             industrial projects across {SITE.address.state}.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 1.05 }}
//             className="mt-9 flex flex-wrap items-center gap-4"
//           >
//             <Button as="a" href="#contact" variant="primary" icon={ArrowRight}>
//               Get Free Consultation
//             </Button>
//             <Button as="a" href={SITE.phoneHref} variant="outline" icon={PhoneCall} iconPosition="left">
//               Call Now
//             </Button>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.6, delay: 1.3 }}
//             className="mt-14 flex items-center gap-2"
//             aria-hidden="true"
//           >
//             {HERO_IMAGES.map((image, index) => (
//               <span
//                 key={index}
//                 className={`h-1 rounded-full transition-all duration-500 ${
//                   index === activeSlide ? "w-8 bg-secondary" : "w-3 bg-white/30"
//                 }`}
//               />
//             ))}
//           </motion.div>
//         </div>
//       </Container>

//       <a
//         href="#about"
//         aria-label="Scroll to About section"
//         className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60 hover:text-white"
//       >
//         <ChevronDown className="h-7 w-7 animate-bounce" aria-hidden="true" />
//       </a>
//     </section>
//   );
// }




import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { PhoneCall, ArrowRight, ChevronDown } from "lucide-react";
import Button from "../components/Button";
import Container from "../components/Container";
import { HERO_IMAGES } from "../constants/heroImages";
import { SITE } from "../constants/siteConfig";

export default function Hero() {
  const headlineRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const words = headlineRef.current?.querySelectorAll("[data-word]");
    if (!words?.length) return;

    gsap.fromTo(
      words,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        delay: 0.4,
      }
    );
  }, []);

  const headline = "Building Your Dreams With Precision & Excellence";

  return (
    <section
      id="home"
      className="relative flex flex-col overflow-hidden bg-primary md:min-h-screen md:flex-row"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-float absolute left-[8%] top-[22%] h-24 w-24 rounded-2xl border border-secondary/30 bg-secondary/10 backdrop-blur-sm sm:h-32 sm:w-32" />
        <div className="animate-float-slow absolute right-[10%] top-[16%] h-16 w-16 rotate-45 border border-accent/40 bg-accent/10 sm:h-20 sm:w-20" />
        <div className="animate-float absolute bottom-[18%] right-[16%] h-20 w-20 rounded-full border border-white/20 bg-white/5" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 order-2 flex w-full items-center py-16 md:order-1 md:w-1/2 md:py-0">
        <Container>
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="dim-line inline-block px-4 font-mono-label text-xs font-semibold uppercase tracking-[0.3em] text-secondary"
            >
              Est. Engineering &amp; Architectural Consultancy
            </motion.span>

            <h1
              ref={headlineRef}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
            >
              {headline.split(" ").map((word, index) => (
                <span key={index} className="mr-3 inline-block overflow-hidden align-bottom last:mr-0">
                  <span data-word className="inline-block">
                    {word === "Excellence" ? <span className="text-accent">{word}</span> : word}
                  </span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Professional construction &amp; architectural consultancy —
              trusted engineering solutions for residential, commercial &amp;
              industrial projects across {SITE.address.state}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button as="a" href="#contact" variant="primary" icon={ArrowRight}>
                Get Free Consultation
              </Button>
              <Button as="a" href={SITE.phoneHref} variant="outline" icon={PhoneCall} iconPosition="left">
                Call Now
              </Button>
            </motion.div>
          </div>
        </Container>
      </div>

      <div className="relative order-1 h-[55vh] w-full sm:h-[65vh] md:order-2 md:h-screen md:w-1/2">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          speed={1000}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          className="h-full w-full"
        >
          {HERO_IMAGES.map((image, id) => (
            <SwiperSlide key={id}>
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent md:bg-gradient-to-r md:from-primary/70 md:via-transparent md:to-transparent"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
          aria-hidden="true"
        >
          {HERO_IMAGES.map((image, index) => (
            <span
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${
                index === activeSlide ? "w-8 bg-secondary" : "w-3 bg-white/40"
              }`}
            />
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 text-white/60 hover:text-white md:flex"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}