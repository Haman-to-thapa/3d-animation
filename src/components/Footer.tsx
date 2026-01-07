import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FinalSectionProps {
  titleLines?: string[];
  subtitle?: string;
  ctaText?: string;
}

export default function FinalSection({
  titleLines = ["No Limits.", "Only Next Level."],
  subtitle = "Where innovation meets imagination",
  ctaText = "Explore More"
}: FinalSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionElement = sectionRef.current;
    const titleElement = titleRef.current;
    const subtitleElement = subtitleRef.current;
    const particlesElement = particlesRef.current;

    if (!sectionElement || !titleElement || !subtitleElement) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionElement,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
          markers: false,
        },
      });

      timeline
        .fromTo(
          titleElement,
          {
            scale: 0.7,
            opacity: 0,
            filter: "blur(20px)",
            y: 80
          },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1.5,
            ease: "power4.out"
          }
        )
        .fromTo(
          subtitleElement,
          {
            y: 40,
            opacity: 0,
            scale: 0.9
          },
          {
            y: 0,
            opacity: 0.8,
            scale: 1,
            duration: 1,
            ease: "power3.out"
          },
          "-=0.5"
        );

      gsap.fromTo(
        ".glow-effect",
        {
          boxShadow: "0 0 0px rgba(59, 130, 246, 0)"
        },
        {
          boxShadow: "0 0 60px rgba(59, 130, 246, 0.4)",
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut"
        }
      );

      if (particlesElement) {
        gsap.fromTo(
          ".particle",
          {
            y: 0,
            opacity: 0
          },
          {
            y: -100,
            opacity: 1,
            duration: 2,
            stagger: 0.1,
            repeat: -1,
            ease: "power2.inOut"
          }
        );
      }
    });

    mm.add("(max-width: 767px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionElement,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1.5,
        },
      });

      timeline
        .fromTo(
          titleElement,
          {
            scale: 0.8,
            opacity: 0,
            y: 60
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out"
          }
        )
        .fromTo(
          subtitleElement,
          {
            y: 30,
            opacity: 0
          },
          {
            y: 0,
            opacity: 0.8,
            duration: 0.8,
            ease: "power2.out"
          },
          "-=0.3"
        );
    });

    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionElement) return;

      const { clientX, clientY } = e;
      const { width, height, left, top } = sectionElement.getBoundingClientRect();

      const x = (clientX - left) / width;
      const y = (clientY - top) / height;

      gsap.to(titleElement, {
        x: (x - 0.5) * 20,
        y: (y - 0.5) * 20,
        duration: 1,
        ease: "power2.out"
      });
    };

    sectionElement.addEventListener("mousemove", handleMouseMove);

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      sectionElement.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="final relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden px-4"
    >
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div
          ref={titleRef}
          className="space-y-2 md:space-y-4 glow-effect p-8 md:p-12 rounded-3xl bg-gradient-to-br from-gray-900/30 to-black/50 backdrop-blur-sm border border-white/10"
        >
          {titleLines.map((line, index) => (
            <h2
              key={index}
              className="text-[clamp(2.5rem,10vw,5rem)] md:text-[clamp(3.5rem,15vw,7rem)] font-bold leading-[0.85] tracking-[-0.02em] md:tracking-[-0.03em] uppercase bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent"
            >
              {line}
            </h2>
          ))}
        </div>

        <p
          ref={subtitleRef}
          className="mt-8 md:mt-12 text-base md:text-xl text-white/70 tracking-widest font-light"
        >
          {subtitle}
        </p>

        <div className="mt-12 md:mt-16 flex justify-center">
          <button className="group relative px-8 md:px-12 py-3 md:py-4 bg-transparent border-2 border-white/20 rounded-full overflow-hidden transition-all duration-300 hover:border-blue-400/50">
            <span className="relative z-10 text-sm md:text-base tracking-widest text-white group-hover:text-blue-200 transition-colors">
              {ctaText}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
          </button>
        </div>
      </div>

      <div
        ref={particlesRef}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-[1px] h-[1px] bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100 + 100}%`,
            }}
          />
        ))}
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl" />
    </section>
  );
}