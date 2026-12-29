import { useEffect } from "react";
import Dashboard from "@/components/Dashboard";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import WhyMeSection from "@/components/WhyMeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";


const Index = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle("entered",entry.isIntersecting);
    });
    document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <div className="reading" aria-hidden="true" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <Dashboard />
        <ProjectsSection />
        <section className="container max-w-4xl py-16" aria-labelledby="experience">
          <h2 id="experience" className="text-3xl font-bold mb-6">Experience</h2>
          <article className="border-l-2 border-primary pl-4 mb-7">
            <h3 className="text-lg font-semibold">Data Analyst &amp; AI Engineer</h3>
            <p className="font-medium">Appic Softwares · Internship</p>
            <p className="text-primary text-sm my-2">May 2026 – Present · On-site<br />Jaipur, Rajasthan, India</p>
            <p className="text-muted-foreground">I help collect, clean and analyze data to support business and operational decisions.</p>
          </article>
          <article className="border-l-2 border-border pl-4">
          <h3 className="text-lg font-semibold">ML, Power BI &amp; Tableau Intern</h3>
          <p className="font-medium">Upflairs Pvt. Ltd.</p>
          <p className="text-primary text-sm my-2">July – August 2025</p>
          <p className="text-muted-foreground">Standardized 100,000+ records across regions and built Power BI and Tableau dashboards to explore revenue trends and customer segments.</p>
          </article>
        </section>
        <SkillsSection />
        <CertificationsSection />
        <WhyMeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

export { skills } from "@/components/Dashboard";
export { roles } from "@/components/HeroSection";
export { default as Chatbot } from "@/components/Chatbot";
