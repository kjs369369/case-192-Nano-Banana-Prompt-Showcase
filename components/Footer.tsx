import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="flex-shrink-0 bg-slate-800/50 p-3 border-t border-slate-700">
      <div className="container mx-auto flex justify-center items-center gap-4 text-sm">
        <span className="text-slate-400">Developed by AICLAB 김진수</span>
        <a
          href="https://www.youtube.com/@aiclab"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-rose-700 hover:bg-rose-800 text-white font-semibold py-1 px-3 rounded-lg transition-all duration-200"
          aria-label="AICLAB YouTube channel"
        >
          <span>AICLAB</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;