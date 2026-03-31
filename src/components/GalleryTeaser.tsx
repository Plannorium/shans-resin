import React from "react";
import Image from "next/image";

export const GalleryTeaser = () => {
  return (
    <section id="gallery" className="py-32 px-8 md:px-20 bg-surface">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="flex justify-between items-end border-b border-primary/10 pb-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline leading-tight">Signature <span className="italic">Pieces</span></h2>
            <p className="text-on-surface-variant max-w-md font-body leading-relaxed">
              Explore our curated selection of bespoke resin creations. Each piece is a unique dialogue between liquid glass and hand-placed elements.
            </p>
          </div>
          <a className="font-label text-sm font-semibold underline underline-offset-8 decoration-primary/30 hover:decoration-primary transition-colors uppercase tracking-widest text-primary pb-2" href="#">
            View Full Gallery
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Main Large Item */}
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden group h-[600px] shadow-xl">
            <Image 
              src="/coasters.png" 
              alt="Cerulean Drift Coasters" 
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10 backdrop-blur-[1px] group-hover:backdrop-blur-none">
              <span className="text-white text-sm font-semibold tracking-widest uppercase mb-4 opacity-0 group-hover:opacity-100 transition-all duration-700">Artisanal Decor</span>
              <h3 className="text-white text-3xl font-headline mb-4 group-hover:translate-x-4 transition-transform duration-500 italic">Cerulean Drift Coasters</h3>
              <p className="text-white/80 font-body text-sm max-w-xs mb-4">Set of four circular resin coasters with vibrant teal pigments and crushed gold leaf.</p>
              <button className="text-white font-semibold text-xs tracking-widest uppercase flex items-center gap-2 hover:gap-4 transition-all duration-300">
                Shop This Item <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-1 relative rounded-2xl overflow-hidden group h-[600px] shadow-xl">
            <Image 
              src="/floral-frame.png" 
              alt="Floral Memory Frame" 
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface/90 backdrop-blur-md rounded-xl shadow-lg border border-primary/5 group-hover:-translate-y-2 transition-transform duration-500">
              <p className="text-primary font-label text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Preservation</p>
              <h4 className="text-on-surface font-headline text-lg group-hover:text-primary transition-colors">Floral Memory Frame</h4>
              <p className="text-xs text-on-surface-variant mt-2 font-body font-light">Custom botanical preservation.</p>
            </div>
          </div>

          <div className="md:col-span-1 relative rounded-2xl overflow-hidden group h-[600px] shadow-xl">
            <Image 
              src="/hero-keychain.png" 
              alt="Monogram Keyholders" 
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface/90 backdrop-blur-md rounded-xl shadow-lg border border-primary/5 group-hover:-translate-y-2 transition-transform duration-500">
              <p className="text-primary font-label text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Bespoke Gifting</p>
              <h4 className="text-on-surface font-headline text-lg group-hover:text-primary transition-colors font-semibold italic">Monogram Keyholders</h4>
              <p className="text-xs text-on-surface-variant mt-2 font-body font-light">Handcrafted with gold lettering.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
