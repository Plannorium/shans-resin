"use client";
import React from "react";
import Image from "next/image";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 md:px-24 overflow-hidden bg-surface py-20 lg:py-24 transition-all duration-1000">
      <div className="absolute top-0 right-0 w-full h-[50%] bg-linear-to-b from-stone-100/50 to-transparent -z-10"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 w-full max-w-7xl mx-auto items-center mt-12 lg:mt-20">
        {/* Left Side Content - Premium Narrative */}
        <div className="md:col-span-5 z-20 space-y-10 lg:space-y-12 animate-in fade-in slide-in-from-left duration-1000 relative">
          <div className="space-y-6 lg:space-y-8">
            <span className="font-label text-[10px] lg:text-xs tracking-[0.4em] uppercase text-primary-container font-black inline-block border-b-2 border-primary-container/20 pb-2">Shaans Resin Work</span>
            <h1 className="text-5xl lg:text-[5.5rem] leading-[1.1] lg:leading-[1.05] tracking-tight text-on-surface font-black font-headline">
              Making the <br/><span className="text-primary-container italic transition-colors hover:text-primary duration-500">ordinary</span>, <br/>extraordinary.
            </h1>
            <p className="text-lg lg:text-xl text-on-surface-variant max-w-md leading-relaxed font-body font-light opacity-80 group hover:opacity-100 transition-opacity">
              Custom gifts, personal touches — your vision, my craft. High-end handcrafted resin creations designed for the modern collector.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 pt-4 lg:pt-6">
            <button className="group relative px-10 lg:px-12 py-5 lg:py-6 bg-stone-950 text-white font-black rounded-2xl shadow-2xl transition-all duration-500 hover:scale-105 active:scale-95 overflow-hidden cursor-pointer">
               <span className="relative z-10 text-[12px] lg:text-[13px] tracking-[0.2em] uppercase flex items-center justify-center gap-3">
                 Shop Collection
                 <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 duration-300">shopping_cart</span>
               </span>
               <div className="absolute inset-0 bg-primary-container opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </button>
            <button className="group relative px-10 lg:px-12 py-5 lg:py-6 border-2 border-primary-container/20 hover:border-primary-container text-primary-container font-black rounded-2xl transition-all duration-500 hover:bg-primary-container/5 active:scale-95 flex items-center justify-center gap-3 cursor-pointer">
               <span className="text-[12px] lg:text-[13px] tracking-[0.2em] uppercase">Start Custom Order</span>
               <span className="material-symbols-outlined text-2xl group-hover:rotate-45 duration-300">add</span>
            </button>
          </div>

          {/* Social Proof - Fixed Placeholder Images */}
          <div className="pt-10 lg:pt-12 flex items-center gap-6 lg:gap-8 group hover:opacity-100 transition-all duration-1000">
             <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border-2 border-white bg-linear-to-tr from-stone-200 to-stone-100 relative overflow-hidden shadow-sm">
                     <Image 
                       src={`/collector-${i}.png`} 
                       alt="Collector" 
                       fill 
                       sizes="48px"
                       className="object-cover hover:scale-110 transition-all duration-500"
                     />
                  </div>
                ))}
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border-2 border-white bg-on-surface flex items-center justify-center text-[10px] text-white font-black shadow-sm">+</div>
             </div>
             <p className="text-[10px] tracking-[0.2em] uppercase font-black text-on-surface-variant opacity-70 group-hover:opacity-100 transition-opacity">Join 500+ Luxury Collectors</p>
          </div>
        </div>

        {/* Right Side Composition - Adjusted for Mobile Visibility */}
        <div className="md:col-span-7 relative flex justify-center items-center z-10 py-10">
          <div className="relative w-full max-w-[500px] aspect-square group cursor-pointer transition-all duration-1000">
            {/* Main Interactive Asset Card */}
            <div className="absolute inset-2 md:inset-4 rounded-[40px] overflow-hidden shadow-2xl z-10 bg-white p-3 md:p-4 transition-all duration-1000 group-hover:rotate-2 hover:shadow-primary-container/30 border border-stone-100">
               <div className="relative w-full h-full rounded-[28px] md:rounded-[32px] overflow-hidden">
                  <Image 
                    src="/hero-keychain.png" 
                    alt="Luxury resin keychain with gold flakes" 
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-1000 scale-105 group-hover:scale-110"
                    priority
                  />
                  {/* Text Overlay - Improved for Mobile */}
                  <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                  <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white z-20 space-y-2 lg:space-y-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-[10px] tracking-[0.4em] uppercase font-black opacity-60">Personalized Masterpiece</span>
                    <h3 className="text-3xl md:text-5xl font-headline font-black italic mix-blend-plus-lighter">The Shaan Keyholder</h3>
                  </div>
               </div>
            </div>
            
            {/* Soft Ambient Globs */}
            <div className="absolute -top-10 -right-10 w-[110%] h-[110%] bg-primary-container/10 rounded-full blur-[100px] md:blur-[160px] -z-10 animate-pulse transition-all"></div>
            <div className="absolute -bottom-10 -left-10 w-[110%] h-[110%] bg-primary/10 rounded-full blur-[100px] md:blur-[160px] -z-10 animate-pulse duration-5000"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
