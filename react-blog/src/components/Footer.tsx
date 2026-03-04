import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-white py-24 px-8 mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
          <div className="mb-12 md:mb-0">
            <div className="text-4xl font-serif font-bold kerning-tight mb-6">Chronicle.</div>
            <p className="max-w-xs opacity-40 text-sm leading-relaxed">
              An editorial exploration of quietude. Documenting the spaces and stories that allow us to pause.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:space-x-24 space-y-8 md:space-y-0 text-xs uppercase tracking-widest">
            <div className="space-y-4">
              <span className="opacity-30 block mb-6">Navigate</span>
              <Link to="/" className="block hover:text-[#137fec] transition-colors">Home</Link>
              <Link to="/posts" className="block hover:text-[#137fec] transition-colors">Posts</Link>
              <Link to="/about" className="block hover:text-[#137fec] transition-colors">About</Link>
            </div>
            <div className="space-y-4">
              <span className="opacity-30 block mb-6">Connect</span>
              <a href="#" className="block hover:text-[#137fec] transition-colors">Instagram</a>
              <a href="#" className="block hover:text-[#137fec] transition-colors">Twitter</a>
              <a href="#" className="block hover:text-[#137fec] transition-colors">Pinterest</a>
            </div>
            <div className="space-y-4">
              <span className="opacity-30 block mb-6">Legal</span>
              <a href="#" className="block hover:text-[#137fec] transition-colors">Privacy</a>
              <a href="#" className="block hover:text-[#137fec] transition-colors">Terms</a>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <span className="text-[10px] opacity-30 uppercase tracking-widest">
            © 2024 CHRONICLE JOURNAL. ALL RIGHTS RESERVED.
          </span>
          <div className="text-6xl md:text-8xl font-serif opacity-5 select-none kerning-tight">
            Chronicle.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;