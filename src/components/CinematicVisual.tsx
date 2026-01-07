import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CinematicVisualProps {
  videoSrc?: string;
  title?: string;
}

export default function CinematicVisual({
  videoSrc = "/video.mp4",
  title = "Beyond Motion"
}: CinematicVisualProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    const textElement = textRef.current;
    const sectionElement = sectionRef.current;

    if (!videoElement || !textElement || !sectionElement) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      timeline
        .fromTo(
          videoElement,
          { scale: 1 },
          { scale: 1.4, ease: "none" }
        )
        .fromTo(
          textElement,
          { y: 80, opacity: 0 },
          { y: 0, opacity: 0.9 },
          0
        )
        .to(
          videoElement,
          { filter: "brightness(0.4)" },
          0.5
        );
    });

    mm.add("(max-width: 767px)", () => {
      gsap.to(videoElement, {
        scale: 1.1,
        scrollTrigger: {
          trigger: sectionElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.fromTo(
        textElement,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 0.9,
          scrollTrigger: {
            trigger: sectionElement,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1,
          },
        }
      );
    });

    const handleVideoError = () => {
      if (videoElement) {
        videoElement.style.display = "none";
        const fallbackDiv = document.createElement("div");
        fallbackDiv.className = "absolute inset-0 w-full h-full object-cover bg-gradient-to-br from-blue-900/80 via-purple-900/60 to-pink-900/40";
        sectionElement.appendChild(fallbackDiv);
      }
    };

    if (videoElement) {
      videoElement.addEventListener("error", handleVideoError);
    }

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      if (videoElement) {
        videoElement.removeEventListener("error", handleVideoError);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="cinematic relative min-h-screen overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <h2
          ref={textRef}
          className="text-[clamp(2.5rem,10vw,6rem)] md:text-[clamp(3rem,12vw,8rem)] font-medium leading-[0.9] tracking-[-0.02em] md:tracking-[-0.03em] text-center text-white uppercase opacity-90"
        >
          {title.split(" ").map((word, index) => (
            <span key={index} className="block">
              {word}
            </span>
          ))}
        </h2>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 text-white/60 text-xs tracking-widest">
          <span className="animate-pulse">▶</span>
          <span>CINEMATIC EXPERIENCE</span>
        </div>
      </div>
    </section>
  );
}