import React from "react";
import Image from "next/image";

export const GalleryTeaser = () => {
  return (
    <section id="gallery" className="py-32 px-8 md:px-20 bg-surface">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="border-b border-primary/10 pb-12 mb-12">
          <div className="mb-8">
            <h2 className="text-5xl md:text-6xl font-headline leading-none font-black uppercase tracking-tight text-on-surface">
               SIGNATURE
            </h2>
            <h2 className="text-5xl md:text-6xl font-headline leading-none font-black uppercase tracking-tight italic text-primary-container">
               PIECES
            </h2>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between max-w-2xl relative">
            <p className="text-on-surface-variant max-w-sm font-body leading-relaxed font-bold text-lg md:text-xl grow">
              Explore our curated selection of bespoke resin creations. Each piece is a unique dialogue between liquid glass and hand-placed elements.
            </p>
            <a className="whitespace-nowrap font-label text-sm font-black transition-colors uppercase tracking-[0.3em] text-primary-container pb-0 md:pb-1 mt-6 md:mt-0 md:ml-6 cursor-pointer flex items-center justify-start md:justify-end gap-2 group/link self-start md:self-end" href="/gallery">
              <span>GALLERY</span>
              <span className="material-symbols-outlined text-xl group-hover/link:translate-x-2 transition-transform">arrow_forward</span>
            </a>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Main Large Item */}
          <div className="md:col-span-2 relative rounded-[40px] overflow-hidden group h-[600px] shadow-2xl border border-stone-100 cursor-pointer">
            <Image 
              src="/coasters.png" 
              alt="Cerulean Drift Coasters" 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {/* Hover State Layer */}
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10 z-10">
               <a 
                href="https://wa.me/2349015868517?text=Hello Shaan's Resin, I'm interested in the Cerulean Drift Coasters!" 
                target="_blank"
                className="text-white font-black text-[10px] lg:text-xs tracking-widest uppercase flex items-center justify-center gap-3 hover:gap-5 transition-all duration-500 bg-primary-container/20 backdrop-blur-md w-fit px-8 py-4 rounded-full border border-white/20 cursor-pointer"
              >
                Inquire via WhatsApp <span className="material-symbols-outlined text-lg">north_east</span>
              </a>
            </div>
            {/* Persistent Label */}
            <div className="absolute bottom-6 left-6 right-6 p-8 bg-white/95 backdrop-blur-3xl rounded-[32px] shadow-2xl border border-stone-100 group-hover:translate-y-4 group-hover:opacity-0 transition-all duration-700">
              <p className="text-primary-container font-label text-[10px] uppercase tracking-[0.4em] font-black mb-2">Home Decor</p>
              <h4 className="text-on-surface font-headline text-2xl font-black italic">Cerulean Drift Coasters</h4>
              <p className="text-xs text-on-surface-variant mt-2 font-body font-medium leading-relaxed opacity-70">Hand-poured ocean-inspired coasters with gold leaf accents.</p>
            </div>
          </div>

          <div className="md:col-span-1 relative rounded-[40px] overflow-hidden group h-[600px] shadow-2xl border border-stone-100 cursor-pointer">
            <Image 
              src="/floral-frame.png" 
              alt="Floral Memory Frame" 
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {/* Hover State Layer */}
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 z-10">
               <a 
                href="https://wa.me/2349015868517?text=Hello Shaan's Resin, I'm interested in the Floral Memory Frame!" 
                target="_blank"
                className="text-white font-black text-[10px] tracking-widest uppercase flex items-center justify-center gap-3 hover:gap-5 transition-all duration-500 bg-primary-container/20 backdrop-blur-md w-full px-6 py-4 rounded-full border border-white/20 cursor-pointer"
              >
                Inquire via WhatsApp <span className="material-symbols-outlined text-lg">north_east</span>
              </a>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-3xl rounded-[32px] shadow-2xl border border-stone-100 group-hover:translate-y-4 group-hover:opacity-0 transition-all duration-700 z-20">
              <p className="text-primary-container font-label text-[10px] uppercase tracking-[0.4em] font-black mb-2">Preservation</p>
              <h4 className="text-on-surface font-headline text-lg group-hover:text-primary transition-colors font-black italic">Floral Memory Frame</h4>
              <p className="text-[10px] leading-relaxed text-on-surface-variant mt-2 font-body font-medium opacity-70 uppercase tracking-widest">Custom botanical preservation.</p>
            </div>
          </div>

          <div className="md:col-span-1 relative rounded-[40px] overflow-hidden group h-[600px] shadow-2xl border border-stone-100 cursor-pointer">
            <Image 
              src="/hero-keychain.png" 
              alt="Monogram Keyholders" 
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {/* Hover State Layer */}
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 z-10">
               <a 
                href="https://wa.me/2349015868517?text=Hello Shaan's Resin, I'm interested in the Monogram Keyholders!" 
                target="_blank"
                className="text-white font-black text-[10px] tracking-widest uppercase flex items-center justify-center gap-3 hover:gap-5 transition-all duration-500 bg-primary-container/20 backdrop-blur-md w-full px-6 py-4 rounded-full border border-white/20 cursor-pointer"
              >
                Inquire via WhatsApp <span className="material-symbols-outlined text-lg">north_east</span>
              </a>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-3xl rounded-[32px] shadow-2xl border border-stone-100 group-hover:translate-y-4 group-hover:opacity-0 transition-all duration-700 z-20">
              <p className="text-primary-container font-label text-[10px] uppercase tracking-[0.4em] font-black mb-2">Bespoke Gifting</p>
              <h4 className="text-on-surface font-headline text-lg group-hover:text-primary transition-colors font-black italic">Monogram Keyholders</h4>
              <p className="text-[10px] leading-relaxed text-on-surface-variant mt-2 font-body font-medium opacity-70 uppercase tracking-widest">Handcrafted with gold lettering.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
