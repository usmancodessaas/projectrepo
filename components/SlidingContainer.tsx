
import React from 'react';
import type { SlidingContainerProps } from '../types';

const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
    </svg>
);


const SlidingContainer: React.FC<SlidingContainerProps> = ({ isSlid, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 p-8 flex flex-col justify-center items-center text-white cursor-pointer transition-transform duration-500 ease-in-out z-10 transform ${
        isSlid ? '-translate-x-full' : 'translate-x-0'
      }`}
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Click to Reveal</h2>
        <p className="text-indigo-200 mb-6">This panel will slide away.</p>
        <div className="flex items-center justify-center text-lg font-medium bg-white/20 hover:bg-white/30 transition-colors duration-200 rounded-full px-6 py-3">
          <span className="mr-3">Toggle View</span>
          <ArrowIcon className={`w-6 h-6 transition-transform duration-500 ease-in-out ${isSlid ? 'rotate-180' : ''}`} />
        </div>
      </div>
      <div className="absolute bottom-4 text-xs text-indigo-300 opacity-70">
        Click anywhere on this panel
      </div>
    </div>
  );
};

export default SlidingContainer;
