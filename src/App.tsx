import { useState, useEffect } from "react";
import Hero from './components/Hero';
import CinematicVisual from './components/CinematicVisual';
import StorySection from './components/StorySection';
import FinalSection from "./components/Footer.js";
function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isNavVisible, setIsNavVisible] = useState(true);

  const sections = [
    { id: "hero", label: "Zero Limits" },
    { id: "cinematic", label: "Beyond Motion" },
    { id: "story", label: "The Story" },
    { id: "final", label: "Next Level" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      document.documentElement.scrollHeight;


      if (scrollY > 100) {
        setIsNavVisible(true);
      }

      const offsets = sections.map((section) => {
        const element = document.getElementById(section.id);
        return element ? element.offsetTop : 0;
      });

      for (let i = offsets.length - 1; i >= 0; i--) {
        if (scrollY >= offsets[i] - windowHeight / 3) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  return (
    <main>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isNavVisible ? "translate-y-0" : "-translate-y-full"
        }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-white font-bold tracking-widest text-sm md:text-base">
              ZERO LIMITS
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`relative text-sm tracking-widest transition-all duration-300 ${activeSection === section.id
                    ? "text-blue-400"
                    : "text-white/70 hover:text-white"
                    }`}
                >
                  {section.label}
                  {activeSection === section.id && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>


            <button className="md:hidden text-white/80">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>


        <div className="h-0.5 w-full bg-gray-800/50">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
            style={{
              width: `${(() => {
                const sections = ["hero", "cinematic", "story", "final"];
                const index = sections.indexOf(activeSection);
                return ((index + 1) / sections.length) * 100;
              })()}%`
            }}
          />
        </div>
      </nav>

      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden md:flex flex-col items-center space-y-4">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="relative group"
          >
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${activeSection === section.id
              ? "bg-blue-400 scale-125"
              : "bg-white/30 group-hover:bg-white/50"
              }`} />
            <span className={`absolute right-full mr-3 whitespace-nowrap text-xs tracking-widest transition-all duration-300 ${activeSection === section.id
              ? "text-blue-400 opacity-100 translate-x-0"
              : "text-white/60 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              }`}>
              {section.label}
            </span>
            <span className={`absolute left-full ml-3 text-xs text-white/40 ${activeSection === section.id ? "opacity-100" : "opacity-0"
              }`}>
              0{index + 1}
            </span>
          </button>
        ))}
      </div>


      <div id="hero">
        <Hero />
      </div>
      <div id="cinematic">
        <CinematicVisual />
      </div>
      <div id="story">
        <StorySection />
      </div>
      <div id="final">
        <FinalSection />
      </div>
    </main>
  );
}

export default App;