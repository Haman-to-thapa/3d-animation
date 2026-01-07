import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StorySectionProps {
  lines?: string[];
  highlightColor?: string;
}

export default function StorySection({
  lines = [
    "Pushing Limits",
    "Is Not About Speed",
    "It's About Control"
  ],
  highlightColor = "#3b82f6"
}: StorySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    const mm = gsap.matchMedia();
    const lineElements = lineRefs.current.filter(Boolean) as HTMLElement[];

    mm.add("(min-width: 768px)", () => {
      lineElements.forEach((line, index) => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionElement,
            start: `top+=${index * 200}px center`,
            end: "bottom center",
            scrub: 1,
            markers: false,
          },
        });

        timeline
          .fromTo(
            line,
            {
              y: 100,
              opacity: 0,
              scale: 0.8,
              filter: "blur(10px)"
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              scale: 1,
              filter: "blur(0px)",
              ease: "power3.out"
            }
          )
          .to(
            line,
            {
              color: highlightColor,
              duration: 0.5,
              ease: "power2.inOut"
            },
            "+=0.2"
          )
          .to(
            line,
            {
              color: "#ffffff",
              duration: 0.5,
              ease: "power2.inOut"
            },
            "+=0.5"
          );
      });

      gsap.fromTo(
        ".highlight-bar",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionElement,
            start: "top center",
            end: "bottom center",
            scrub: 0.5,
          },
        }
      );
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

      lineElements.forEach((line, index) => {
        timeline.fromTo(
          line,
          {
            y: 60,
            opacity: 0,
            scale: 0.9
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power2.out"
          },
          index * 0.3
        );
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [highlightColor]);

  return (
    <section
      ref={sectionRef}
      className="story relative min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900/20 to-black px-4 py-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="space-y-4 md:space-y-8 text-center">
          {lines.map((line, index) => (
            <div key={index} className="relative">
              <p
                ref={el => { lineRefs.current[index] = el; }}
                className="text-[clamp(2rem,8vw,4.5rem)] md:text-[clamp(3rem,10vw,6rem)] font-medium leading-[0.9] tracking-[-0.02em] md:tracking-[-0.03em] uppercase text-white/90"
              >
                {line}
              </p>
              {index < lines.length - 1 && (
                <div className="hidden md:block">
                  <div
                    className="highlight-bar absolute -bottom-4 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent origin-left transform"
                    style={{ backgroundColor: `${highlightColor}40` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 flex justify-center">
          <div className="text-sm md:text-base text-white/50 tracking-widest font-light">
            <span className="animate-pulse inline-block mr-2">⟢</span>
            STORY UNFOLDS
            <span className="animate-pulse inline-block ml-2">⟣</span>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="absolute top-1/2 left-4 md:left-8 w-0.5 h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <div className="absolute top-1/2 right-4 md:right-8 w-0.5 h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
    </section>
  );
}