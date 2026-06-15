import React from 'react';

export const Logo = ({ className = "h-56" }: { className?: string }) => (
  <div className="flex items-center text-white">
    <img 
      src="https://www.image2url.com/r2/default/images/1781502573480-325d6552-4ffa-4877-b14a-13b5b133e93a.png" 
      alt="AGAM Logo" 
      className={`${className} w-auto object-contain shrink-0`}
    />
  </div>
);

export const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-10">
    {subtitle && <p className="text-gold-500 font-medium tracking-[0.2em] uppercase text-[10px] mb-4">{subtitle}</p>}
    <h2 className="font-serif italic text-4xl text-white font-light">{title}</h2>
    <div className="w-12 h-px bg-gold-500/50 mt-6"></div>
  </div>
);
