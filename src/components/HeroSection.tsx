
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useState, useEffect } from "react";

export const roles = ["Data Analyst", "AI Engineer", "ML Enthusiast", "Problem Solver"];

function TypedRole() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change",change);
    return () => media.removeEventListener("change",change);
  }, []);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("main > section");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      hero.classList.toggle("in-frame",entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  const [role, setRole] = useState(0);
  const [count, setCount] = useState(roles[0].length);
  const [erasing, setErasing] = useState(false);
  const word = roles[role];
  useEffect(() => {
    if (reduced || !visible) return;
    const complete = count === word.length;
    const timer = setTimeout(() => {
      if (erasing && count === 0) {
        setRole((role + 1) % roles.length);
        setErasing(false);
      } else if (complete && !erasing) setErasing(true);
      else setCount(count + (erasing ? -1 : 1));
    }, erasing ? 45 : complete ? 1800 : 90);
    return () => clearTimeout(timer);
  }, [role, count, word, reduced, visible, erasing]);
  return <>
    <span className="sr-only">Data Analyst &amp; AI Engineer</span>
    <span aria-hidden="true">{reduced ? "Data Analyst & AI Engineer" : <>
      I'm {role === 1 ? "an" : "a"} <span className="gradient-text">{word.slice(0,count)}</span>
      <span className="inline-block w-[2px] h-[0.9em] align-middle bg-primary ml-1 animate-pulse"/>
    </>}</span>
  </>;
}

const HeroSection = () => {

  return (
    <section className="isolate min-h-[100svh] flex items-center justify-center pt-20 pb-10 relative overflow-hidden">
      <svg aria-hidden="true" className="absolute bottom-0 left-0 w-full pointer-events-none text-primary opacity-20" viewBox="0 0 1200 180">
        <path className="trace" pathLength="1" d="M0 123L105 68L182 110L272 91L397 150L592 168L780 142L924 105L1030 118L1120 55L1200 21" stroke="currentColor" strokeWidth="2" fill="none"/>
        {[[105,68],[182,110],[272,91],[397,150],[780,142],[924,105],[1030,118],[1120,55]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}
      </svg>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Available for Opportunities
            </span>
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight"
          >
            <span data-name="Deepak Sharma" className="gradient-text animate-gradient">Deepak Sharma</span>
          </h1>

          <h2
            className="text-2xl md:text-3xl lg:text-4xl font-semibold text-muted-foreground mb-6 min-h-[2.5em] sm:min-h-[1.5em]"
          >
            <TypedRole />
          </h2>

          <p
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            I use Python, SQL and Power BI to explore hiring trends, build dashboards and develop AI tools for recruiters.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#projects">
                View My Projects
                <ArrowRight className="ml-2" size={20} />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="/Deepak_Sharma_Resume.pdf" download="Deepak_Sharma_Resume.pdf">
                <Download className="mr-2" size={20} />
                Download Resume
              </a>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          <div
            className="mt-10 sm:mt-16 flex items-center justify-center gap-3 sm:gap-8 text-muted-foreground"
          >
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">8.6</p>
              <p className="text-sm">CGPA</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">8</p>
              <p className="text-sm">Projects</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">8</p>
              <p className="text-sm">Certifications</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hidden md:block absolute bottom-4 left-1/2 -translate-x-1/2"
      >
        <div className="animate-bounce w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
