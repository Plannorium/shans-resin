"use client";
import React from "react";
import Image from "next/image";

export const CustomOrder = () => {
  return (
    <section id="custom-order" className="py-32 px-8 md:px-20 bg-surface-container-low transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
          {/* Form Context */}
          <div className="lg:col-span-5 space-y-8">
            <span className="text-primary font-label tracking-[0.2em] uppercase text-sm font-bold">Bespoke Creations</span>
            <h2 className="text-5xl md:text-6xl text-on-surface leading-tight">Your vision, <br/><span className="italic">my craft.</span></h2>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-md font-body font-light">
              Every piece of resin is a story waiting to be told. Whether it's preserving a memory or creating a statement piece for your home, I specialize in bringing your unique ideas to life through artisanal precision.
            </p>
            <div className="pt-4 flex items-center gap-4 text-on-surface-variant">
              <div className="w-12 h-[1px] bg-outline-variant"></div>
              <span className="italic font-serif">Handcrafted in small batches</span>
            </div>
            <div className="hidden lg:block relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50">
              <Image 
                src="/hero-keychain.png" 
                alt="Artisan resin process" 
                fill
                className="object-cover opacity-90 transition-opacity duration-500 hover:opacity-100"
              />
            </div>
          </div>

          {/* Custom Order Form Container */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-8 md:p-12 shadow-2xl border border-outline-variant/10">
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="block font-label text-xs tracking-widest uppercase text-on-surface-variant/60 font-bold" htmlFor="name">Full Name</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary-container py-4 transition-all text-on-surface placeholder:text-on-surface-variant/30 text-lg" id="name" name="name" placeholder="E.g. Julianne Smith" type="text" />
                </div>
                {/* WhatsApp Field */}
                <div className="space-y-2">
                  <label className="block font-label text-xs tracking-widest uppercase text-on-surface-variant/60 font-bold" htmlFor="whatsapp">WhatsApp Contact</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary-container py-4 transition-all text-on-surface placeholder:text-on-surface-variant/30 text-lg" id="whatsapp" name="whatsapp" placeholder="+234..." type="tel" />
                </div>
              </div>

              {/* Item Type Radios */}
              <div className="space-y-4">
                <label className="block font-label text-xs tracking-widest uppercase text-on-surface-variant/60 font-bold">Item Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Keychain', 'Frame', 'Candle', 'Other'].map((item) => (
                    <label key={item} className="cursor-pointer group">
                      <input className="hidden peer" name="item_type" type="radio" value={item.toLowerCase()} />
                      <div className="px-4 py-4 rounded-xl border border-outline-variant/20 text-center text-sm font-semibold peer-checked:bg-primary-container peer-checked:text-on-primary-container peer-checked:border-primary-container transition-all hover:border-primary-container/50 group-hover:bg-primary-container/5">
                        {item}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Personalization Details */}
              <div className="space-y-2">
                <label className="block font-label text-xs tracking-widest uppercase text-on-surface-variant/60 font-bold" htmlFor="details">Personalization Details</label>
                <textarea className="w-full bg-surface-container-low/50 rounded-xl border-0 focus:ring-2 focus:ring-primary-container/30 p-5 transition-all text-on-surface placeholder:text-on-surface-variant/30 text-base" id="details" name="details" placeholder="Include names, initials, preferred color palette, or any specific flower types you'd like included..." rows={5}></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold py-6 rounded-xl font-label tracking-widest uppercase text-sm shadow-xl shadow-primary-container/20 hover:shadow-primary-container/40 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300" type="submit">
                  Submit Request
                </button>
                <p className="mt-6 text-center text-xs text-on-surface-variant/60 italic font-body">
                  Once submitted, I will reach out to you via WhatsApp within 24-48 hours to discuss pricing and timeline.
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Multi-Row Featured Samples Bento */}
        <div className="mt-40 space-y-20">
          <h2 className="text-3xl md:text-4xl font-headline text-center italic leading-tight">Inspiration for your order</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-[700px]">
            <div className="md:col-span-8 relative rounded-2xl overflow-hidden group shadow-xl">
              <Image 
                src="/floral-frame.png" 
                alt="Floral Preservation" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:opacity-0 transition-opacity duration-700"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="font-label text-xs uppercase tracking-widest font-bold mb-2 opacity-80">Gift Ideas</p>
                <p className="font-headline text-3xl font-bold">Floral Preservation</p>
              </div>
            </div>
            
            <div className="md:col-span-4 relative rounded-2xl overflow-hidden group shadow-xl">
              <Image 
                src="/coasters.png" 
                alt="Home Decor" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 transition-all duration-500"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="font-label text-xs uppercase tracking-widest font-bold mb-2 opacity-80">Home Decor</p>
                <p className="font-headline text-3xl font-bold italic">Artisanal Trays</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
