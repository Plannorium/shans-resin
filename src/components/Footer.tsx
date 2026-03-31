"use client";
import React from "react";
import { Logo } from "./Logo";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="w-full border-t border-stone-200/10 bg-surface transition-colors duration-500 py-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 px-12 py-24 w-full max-w-7xl mx-auto">
        <div className="md:col-span-1 space-y-8">
          <Logo />
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-on-surface-variant max-w-xs leading-loose font-black opacity-60">
            Curating luxury through handcrafted resin art. Each piece unique, each detail intentional.
          </p>
          <div className="flex gap-6 text-primary-container">
            <a href="https://www.instagram.com/shaan_resin" target="_blank" className="hover:scale-110 transition-transform"><span className="material-symbols-outlined text-2xl font-light">camera</span></a>
            {/* <a href="https://snapchat.com/t/z5ugvdQD" target="_blank" className="hover:scale-110 transition-transform"><span className="material-symbols-outlined text-2xl font-light">chat</span></a> */}
          </div>
        </div>
        
        <div className="md:col-span-1 space-y-10">
          <h4 className="font-sans text-xs tracking-[0.4em] uppercase text-on-surface font-black">Connected</h4>
          <ul className="space-y-6">
            <li>
              <a 
                className="group flex flex-col font-sans text-sm tracking-widest uppercase transition-all duration-500" 
                href="https://wa.me/2349015868517"
                target="_blank"
              >
                <span className="text-on-surface-variant text-[10px] font-black group-hover:text-primary-container transition-colors">Call or DM on WhatsApp</span>
                <span className="text-on-surface font-bold text-lg border-b border-primary-container/10 group-hover:border-primary-container transition-all">09015868517</span>
              </a>
            </li>
            <li>
              <a className="font-sans text-sm tracking-widest uppercase text-on-surface hover:text-primary-container transition-colors font-bold flex items-center gap-3" href="https://www.instagram.com/shaan_resin" target="_blank">
                <span className="material-symbols-outlined text-xl">camera</span>
                @shaan_resin
              </a>
            </li>
            {/* <li>
              <a className="font-sans text-sm tracking-widest uppercase text-on-surface hover:text-primary-container transition-colors font-bold flex items-center gap-3" href="https://snapchat.com/t/z5ugvdQD" target="_blank">
                <span className="material-symbols-outlined text-xl">account_circle</span>
                Snapchat
              </a>
            </li> */}
          </ul>
        </div>

        <div className="md:col-span-1 space-y-10">
          <h4 className="font-sans text-xs tracking-[0.4em] uppercase text-on-surface font-black">Collection</h4>
          <ul className="space-y-4 font-sans text-xs tracking-widest uppercase text-on-surface-variant font-bold">
            <li><a href="#gallery" className="hover:text-primary-container transition-colors">Resin Keychains</a></li>
            <li><a href="#gallery" className="hover:text-primary-container transition-colors">Memory Frames</a></li>
            <li><a href="#gallery" className="hover:text-primary-container transition-colors">Scented Candles</a></li>
            <li><a href="#gallery" className="hover:text-primary-container transition-colors">Custom Trays</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-1 space-y-10 opacity-40 grayscale group hover:grayscale-0 hover:opacity-100 transition-all">
          <h4 className="font-sans text-xs tracking-[0.4em] uppercase text-on-surface font-black">Artisanal Promise</h4>
          <p className="font-sans text-[11px] tracking-widest uppercase text-on-surface-variant font-medium leading-loose">
            Every piece undergoes a multi-day curing process, followed by hand-polishing to achieve a crystal-clear finish.
          </p>
          <div className="flex gap-4">
             <span className="material-symbols-outlined opacity-40">verified</span>
             <span className="material-symbols-outlined opacity-40">palette</span>
             <span className="material-symbols-outlined opacity-40">all_inclusive</span>
          </div>
        </div>
      </div>
      
      <div className="px-12 py-12 border-t border-stone-200/5 flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
        <p className="font-sans text-[10px] tracking-widest uppercase text-on-surface-variant font-black">© {currentYear} Shaan's Resin Art Work. All rights reserved.</p>
        <div className="flex gap-10">
          <a className="font-sans text-[10px] tracking-widest uppercase text-on-surface-variant hover:text-primary-container transition-colors font-black" href="#">Privacy</a>
          <a className="font-sans text-[10px] tracking-widest uppercase text-on-surface-variant hover:text-primary-container transition-colors font-black" href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
};
