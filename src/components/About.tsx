import React from "react";
import Image from "next/image";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-40 px-6 md:px-24 bg-surface relative overflow-hidden transition-colors duration-700">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container/5 rounded-full blur-[120px] -z-10 translate-x-10 -translate-y-10 transform scale-150"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10 -translate-x-10 translate-y-10 transform scale-150"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24 items-start">
          {/* Header Area */}
          <div className="md:w-5/12 space-y-10 lg:space-y-12 group cursor-default">
            <span className="font-label text-[10px] tracking-[0.4em] uppercase text-primary-container font-black inline-block border-b-2 border-primary-container/20 pb-2">Shaans Atelier</span>
            <h2 className="text-4xl md:text-7xl text-on-surface leading-[1.1] tracking-tight group-hover:scale-[1.01] transition-transform duration-700 font-headline font-black italic">Crafting your unique <br/><span className="text-primary-container not-italic">narrative.</span></h2>
            <div className="w-16 md:w-24 h-1 md:h-1.5 bg-primary-container rounded-full opacity-60"></div>
            <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed font-light font-body max-w-lg opacity-80 group-hover:opacity-100 transition-opacity duration-500">
              At Shaan's Resin, we believe that objects should tell a story. What started as a fascination with the fluid elegance of resin has evolved into a studio dedicated to personal expression.
            </p>
          </div>

          <div className="md:w-7/12 space-y-12 lg:space-y-16">
            <p className="text-base md:text-lg text-on-surface-variant/90 leading-relaxed font-body max-w-2xl first-letter:text-5xl first-letter:font-headline first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-primary-container first-letter:mt-1">
              From bespoke <span className="text-on-surface font-black transition-all hover:text-primary-container border-b border-primary-container/10">custom pouches</span> that hold your essentials to <span className="text-on-surface font-black transition-all hover:text-primary-container border-b border-primary-container/10">personalized keyholders</span> and <span className="text-on-surface font-black transition-all hover:text-primary-container border-b border-primary-container/10">memory frames</span> that preserve moments forever. Every piece is an heirloom, every detail a conversation.
            </p>
            
            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
              {/* Custom Pouches Card */}
              <div className="bg-white/40 backdrop-blur-sm p-8 md:p-10 rounded-[32px] space-y-6 hover:shadow-2xl hover:shadow-primary-container/10 transition-all duration-700 group cursor-default border border-stone-100 relative overflow-hidden h-72 md:h-80 flex flex-col justify-end">
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000">
                  <Image 
                    src="/pouch-luxury.png" 
                    alt="Custom Pouches" 
                    fill 
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-cover" 
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-white via-white/80 to-transparent z-10"></div>
                
                <div className="absolute top-8 left-8 p-3 bg-primary-container/10 rounded-2xl text-primary-container group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6 z-20">
                  <span className="material-symbols-outlined text-3xl font-light">category</span>
                </div>
                <div className="space-y-2 relative z-20 transition-transform group-hover:translate-x-2 duration-500">
                  <h3 className="text-xl md:text-2xl font-black font-headline italic">Custom Pouches</h3>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed opacity-70 group-hover:opacity-100 font-medium">Hand-finished organizers that blend utility with luxury.</p>
                </div>
              </div>
              
              {/* Keyholders Card */}
              <div className="bg-white/40 backdrop-blur-sm p-8 md:p-10 rounded-[32px] space-y-6 hover:shadow-2xl hover:shadow-primary-container/10 transition-all duration-700 group cursor-default border border-stone-100 relative overflow-hidden h-72 md:h-80 flex flex-col justify-end">
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000">
                  <Image 
                    src="/keyholder-luxury.png" 
                    alt="Keyholders" 
                    fill 
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-cover" 
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-white via-white/80 to-transparent z-10"></div>

                <div className="absolute top-8 left-8 p-3 bg-primary-container/10 rounded-2xl text-primary-container group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6 z-20">
                  <span className="material-symbols-outlined text-3xl font-light">key</span>
                </div>
                <div className="space-y-2 relative z-20 transition-transform group-hover:translate-x-2 duration-500">
                  <h3 className="text-xl md:text-2xl font-black font-headline italic">Keyholders</h3>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed opacity-70 group-hover:opacity-100 font-medium">Elevate your daily essentials with gold-flecked personalization.</p>
                </div>
              </div>

              {/* Memory Frames Card */}
              <div className="sm:col-span-2 bg-stone-950 p-10 md:p-12 rounded-[32px] space-y-6 hover:shadow-2xl transition-all duration-700 group cursor-default border border-stone-800 relative overflow-hidden h-80 md:h-96 flex flex-col justify-center shadow-22">
                <div className="absolute inset-0 z-0 opacity-40 group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:hover:grayscale-0">
                  <Image 
                    src="/floral-frame.png" 
                    alt="Memory Frame Pattern" 
                    fill 
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover" 
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-stone-900 via-stone-900/40 to-transparent z-10"></div>
                <div className="relative z-20 space-y-4 max-w-sm group-hover:translate-x-3 transition-transform duration-700">
                  <div className="p-3 bg-primary-container/30 w-fit rounded-2xl text-primary-container mb-4 group-hover:scale-110 duration-500 border border-primary-container/20">
                    <span className="material-symbols-outlined text-4xl font-light">frame_person</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-black font-headline text-white italic tracking-tight">Memory Frames</h3>
                  <p className="text-sm md:text-base text-stone-300 leading-relaxed font-body font-light">Encapsulate special dates and dried florals in crystalline resin. Preserving memories through light and form.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
