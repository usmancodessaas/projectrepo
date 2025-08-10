
import React, { useState } from 'react';
import SlidingContainer from './components/SlidingContainer';
import HiddenContent from './components/HiddenContent';

const App: React.FC = () => {
  const [isSlid, setIsSlid] = useState(false);

  const toggleSlide = () => {
    setIsSlid(prevState => !prevState);
  };

  return (
    <main className="h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center font-sans p-4">
      <div className="relative w-full max-w-lg h-80 rounded-2xl shadow-2xl bg-white dark:bg-slate-800 overflow-hidden select-none">
        {/* The content that is revealed */}
        <HiddenContent />

        {/* The clickable, sliding panel on top */}
        <SlidingContainer isSlid={isSlid} onClick={toggleSlide} />
      </div>
    </main>
  );
};

export default App;
