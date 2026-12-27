import React from "react";
import { Header } from "@/components/Header";
import { HeroStage } from "@/components/HeroStage";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ConnectSection } from "@/components/ConnectSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroStage />

        {/* Main body surface sitting cleanly below the rounded hero bottom */}
        <div className="relative z-10 bg-background">
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
        </div>

        <ConnectSection />
      </main>

      <Footer />
    </>
  );
}
