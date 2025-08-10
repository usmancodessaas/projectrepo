
import React from 'react';

const HiddenContent: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col justify-center text-slate-700 dark:text-slate-300">
      <h3 className="text-3xl font-bold mb-4 text-slate-800 dark:text-slate-100">Content Revealed!</h3>
      <p className="mb-4">
        This is the content that was hidden behind the sliding panel. You can place any React components, text, or images here.
      </p>
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300 text-xs font-medium px-2.5 py-1 rounded-full">React</span>
        <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300 text-xs font-medium px-2.5 py-1 rounded-full">TailwindCSS</span>
        <span className="bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-300 text-xs font-medium px-2.5 py-1 rounded-full">TypeScript</span>
      </div>
      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
        Click the panel again to slide it back.
      </p>
    </div>
  );
};

export default HiddenContent;
