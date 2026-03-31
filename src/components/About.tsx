import React from "react";

export const About = () => {
  return (
    <section id="about" className="py-32 px-8 md:px-20 bg-surface-container-low transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="md:w-1/3 space-y-6">
            <span className="font-label text-sm tracking-[0.3em] uppercase text-primary font-bold">The Artisanal Atelier</span>
            <h2 className="text-4xl md:text-5xl text-on-surface leading-tight">Crafting your unique <br/><span className="italic">narrative.</span></h2>
          </div>
          <div className="md:w-2/3 space-y-12">
            <p className="text-xl text-on-surface-variant leading-relaxed font-light font-body max-w-2xl">
              At Shaan's Resin, we believe that objects should tell a story. What started as a fascination with the fluid elegance of resin has evolved into a studio dedicated to personal expression. From bespoke <span className="text-on-surface font-semibold">custom pouches</span> that hold your essentials to <span className="text-on-surface font-semibold">personalized keyholders</span> and <span className="text-on-surface font-semibold">memory frames</span> that preserve moments forever.
            </p>
            
            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-surface-container-lowest p-8 rounded-xl space-y-4 hover:shadow-lg transition-all duration-300 group cursor-default">
                <span className="material-symbols-outlined text-primary text-4xl font-light group-hover:scale-110 transition-transform duration-300">category</span>
                <h3 className="text-xl font-semibold">Custom Pouches</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Hand-finished organizers that blend utility with artisanal luxury.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-xl space-y-4 hover:shadow-lg transition-all duration-300 group cursor-default">
                <span className="material-symbols-outlined text-primary text-4xl font-light group-hover:scale-110 transition-transform duration-300">key</span>
                <h3 className="text-xl font-semibold">Keyholders</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Elevate your everyday essentials with gold-flecked personalization.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-xl space-y-4 hover:shadow-lg transition-all duration-300 group cursor-default">
                <span className="material-symbols-outlined text-primary text-4xl font-light group-hover:scale-110 transition-transform duration-300">frame_person</span>
                <h3 className="text-xl font-semibold">Memory Frames</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Encapsulate special dates and dried florals in crystalline resin.</p>
              </div>
            </div>
            
            <div className="pt-8">
              <a href="#gallery" className="group flex items-center gap-4 text-primary font-bold tracking-widest uppercase text-sm border-b border-primary/20 pb-1 w-fit transition-all duration-300 hover:border-primary">
                Explore Our Process
                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform duration-300">arrow_right_alt</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
