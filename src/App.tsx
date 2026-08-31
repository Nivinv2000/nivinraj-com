import React, { useState } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar } from './components/Navbar';
import { HorizontalCanvas } from './components/HorizontalCanvas';

export const App: React.FC = () => {
  const [isHeroVisible, setIsHeroVisible] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <main className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#bd0016] text-white selection:bg-white selection:text-black">
      {/* 1. Mouse-scrub controlled full-screen video background (fades out past hero) */}
      <BackgroundVideo isHeroVisible={isHeroVisible} />

      {/* 2. Fixed top Navbar (Fades out when a modal is open) */}
      <Navbar isVisible={!isModalOpen} />

      {/* 3. Strict 100vh Horizontal-Only Canvas (Zero Vertical Scroll) */}
      <HorizontalCanvas
        onHeroVisibilityChange={setIsHeroVisible}
        onModalOpenChange={setIsModalOpen}
      />
    </main>
  );
};

export default App;
