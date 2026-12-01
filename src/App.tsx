import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PathwayBridge } from './components/PathwayBridge';
import { CodeComparisonTabs } from './components/CodeComparisonTabs';
import { SlidesGallery } from './components/SlidesGallery';
import { PracticalHub } from './components/PracticalHub';
import { LabWorksheetsSection } from './components/LabWorksheetsSection';
import { SyllabusRoadmap } from './components/SyllabusRoadmap';
import { OutcomesGrading } from './components/OutcomesGrading';
import { ProjectAndAIEthics } from './components/ProjectAndAIEthics';
import { ResourcesSection } from './components/ResourcesSection';
import { Footer } from './components/Footer';
import { SlideViewerModal } from './components/SlideViewerModal';
import { LabWorksheetModal } from './components/LabWorksheetModal';
import { ChapterSlides } from './data/slidesData';
import { LabWorksheetItem } from './data/labWorksheetsData';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedChapter, setSelectedChapter] = useState<ChapterSlides | null>(null);
  const [selectedLab, setSelectedLab] = useState<LabWorksheetItem | null>(null);

  // Track scroll position to update active navbar section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'pathway', 'comparison', 'slides', 'practical', 'worksheets', 'syllabus', 'grading', 'project', 'resources'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <HeroSection />
        <PathwayBridge />
        <CodeComparisonTabs />
        <SlidesGallery onSelectChapter={(ch) => setSelectedChapter(ch)} />
        <PracticalHub />
        <LabWorksheetsSection onSelectLab={(lab) => setSelectedLab(lab)} />
        <SyllabusRoadmap
          onSelectChapter={(ch) => setSelectedChapter(ch)}
          onSelectLab={(lab) => setSelectedLab(lab)}
        />
        <OutcomesGrading />
        <ProjectAndAIEthics />
        <ResourcesSection />
      </main>
      <Footer />

      {/* Interactive Slide Viewer Fullscreen Modal */}
      <SlideViewerModal
        chapter={selectedChapter}
        onClose={() => setSelectedChapter(null)}
      />

      {/* Interactive Lab Worksheet Modal */}
      <LabWorksheetModal
        lab={selectedLab}
        onClose={() => setSelectedLab(null)}
      />
    </div>
  );
};

export default App;
