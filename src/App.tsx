import { MotionConfig } from 'framer-motion';
import { BackgroundCanvas } from './components/ui/BackgroundCanvas';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ToolkitSection } from './components/sections/ToolkitSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { JourneySection } from './components/sections/JourneySection';
import { EducationSection } from './components/sections/EducationSection';
import { BeyondSection } from './components/sections/BeyondSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { ConnectSection } from './components/sections/ConnectSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F1F0E9]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#F4E342] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#080A12]"
        >
          SKIP TO CONTENT
        </a>

        <BackgroundCanvas />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ToolkitSection />
          <ProjectsSection />
          <JourneySection />
          <EducationSection />
          <BeyondSection />
          <GitHubSection />
          <ConnectSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
