import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { CreatorsCarousel } from './components/sections/CreatorsCarousel';
import { About } from './components/sections/About';
import { BestWorkCarousel } from './components/sections/BestWorkCarousel';
import { ProjectsArchive } from './components/sections/ProjectsArchive';
import { ToolsCarousel } from './components/sections/ToolsCarousel';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#07070a] text-slate-100 flex flex-col selection:bg-purple-600/30 selection:text-purple-200">
      {/* Navigation Shell */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Phase 02: Hero Section (LOCKED) */}
        <Hero />

        {/* Phase 03: Creators Carousel Section */}
        <CreatorsCarousel />

        {/* Phase 03: About & Statistics Section */}
        <About />

        {/* Phase 04: Best Work / Featured Edits Carousel */}
        <BestWorkCarousel />

        {/* Phase 05: Projects Archive Section */}
        <ProjectsArchive />

        {/* Phase 05: Tools I Use Section */}
        <ToolsCarousel />

        {/* Phase 06: Contact Section */}
        <Contact />
      </main>

      {/* Phase 06: Final Footer Shell */}
      <Footer />
    </div>
  );
};
export default App;
