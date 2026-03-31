import React from "react";

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-primary-container/30 bg-white shadow-xl overflow-hidden group">
        <span className="text-primary-container font-headline text-2xl font-black italic tracking-tighter group-hover:scale-110 transition-transform duration-300">SR</span>
        <div className="absolute inset-0 bg-primary-container/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="flex flex-col leading-[1.1] pt-0.5">
        <span className="text-xl font-headline font-black text-on-surface tracking-tight italic">Shaans Resin</span>
        <span className="text-[10px] tracking-[0.4em] uppercase text-primary-container font-black opacity-80">Work</span>
      </div>
    </div>
  );
};
