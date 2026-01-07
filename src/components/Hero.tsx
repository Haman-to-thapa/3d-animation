import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const hero = heroRef.current;

    if (!title || !subtitle || !hero) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        title,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: hero,
            start: "top center",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        subtitle,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 0.8,
          duration: 1.2,
          ease: "power2.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: hero,
            start: "top 80%",
            scrub: true,
          },
        }
      );
    });

    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(
        title,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: hero,
            start: "top center",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        subtitle,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 0.8,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: hero,
            start: "top 80%",
            scrub: 0.5,
          },
        }
      );
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-4"
    >
      <div className="relative z-10 text-center max-w-7xl mx-auto">
        <h1
          ref={titleRef}
          className="text-[clamp(3rem,15vw,10rem)] md:text-[clamp(4rem,20vw,12rem)] font-medium leading-[0.85] tracking-tight text-white uppercase mb-6"
        >
          Zero
          <span className="block mt-2">Limits</span>
        </h1>
        <p
          ref={subtitleRef}
          className="text-sm md:text-base tracking-[0.3em] text-white/70 font-light"
        >
          Scroll to explore
        </p>
      </div>

      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-500/20 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default Hero;