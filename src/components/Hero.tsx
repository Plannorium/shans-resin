import React from "react";
import Image from "next/image";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center px-8 md:px-20 overflow-hidden bg-surface py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 w-full max-w-7xl mx-auto items-center">
        {/* Left Side Content */}
        <div className="md:col-span-5 z-10 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <h1 className="text-5xl md:text-7xl leading-[1.05] tracking-tight text-on-surface">
            Making the <span className="italic text-primary">ordinary</span>, extraordinary.
          </h1>
          <p className="text-lg text-on-surface-variant max-w-md leading-relaxed font-body">
            Custom gifts, personal touches — your vision, my craft. Each piece is hand-curated with gold leaf and premium resin for a timeless finish.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <button className="px-10 py-4 bg-primary-container text-on-primary-container font-semibold rounded-lg shadow-xl shadow-primary-container/20 hover:shadow-primary-container/40 hover:-translate-y-0.5 transition-all duration-300">
              Shop Collection
            </button>
            <button className="px-10 py-4 border-b border-stone-300 hover:border-primary text-primary font-medium hover:bg-stone-50 transition-all duration-300">
              Start Custom Order
            </button>
          </div>
        </div>

        {/* Right Side Composition */}
        <div className="md:col-span-7 relative flex justify-center items-center">
          <div className="relative w-full aspect-[4/5] md:aspect-square group cursor-pointer transition-transform duration-700">
            {/* Main Image */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl z-10 bg-surface-container transition-transform duration-700 hover:scale-[1.02]">
              <Image 
                src="/hero-keychain.png" 
                alt="Luxury resin keychain with gold flakes" 
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative Gold Elements */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
