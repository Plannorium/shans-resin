import React from "react";

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary-container/30 bg-white shadow-sm overflow-hidden group">
        <span className="text-primary-container font-headline text-xl font-bold italic tracking-tighter group-hover:scale-110 transition-transform duration-300">SR</span>
        <div className="absolute inset-0 bg-primary-container/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-headline font-bold text-on-surface tracking-tight">Shaan's Resin</span>
        <span className="text-[8px] tracking-[0.3em] uppercase text-on-surface-variant font-bold opacity-60">Art Work</span>
      </div>
    </div>
  );
};
