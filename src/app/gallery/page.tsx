"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const products = [
  {
    id: 1,
    category: "Keychains",
    title: "Custom Name Keychain \"Dr. Suad\"",
    description: "Personalized with hand-laid gold leaf and custom typography preserved in glass-like resin.",
    action: "PERSONALIZE",
    image: "/hero-keychain.png",
    aspectRatio: "aspect-[4/3] md:aspect-square"
  },
  {
    id: 2,
    category: "Accessories",
    title: "Gold Flake Resin Studs",
    description: "Minimalist geometric earrings featuring premium 24k gold flakes suspended in clear eco-resin.",
    action: "ADD TO CART",
    image: "/earrings.png",
    aspectRatio: "aspect-square"
  },
  {
    id: 3,
    category: "Candles",
    title: "Ethereal Scented Resin Vessel",
    description: "Sandalwood and vanilla soy wax housed in a permanent, collectible marbled resin container.",
    action: "ADD TO CART",
    image: "/candle.png",
    aspectRatio: "aspect-square"
  },
  {
    id: 4,
    category: "Accessories",
    title: "Wildflower Meadow Coasters",
    description: "A preserved garden for your coffee table. Set of 4 unique hand-pressed floral coasters.",
    action: "ADD TO CART",
    image: "/coasters.png",
    aspectRatio: "aspect-square"
  }
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All Collections");

  const categories = ["All Collections", "Keychains", "Candles", "Accessories"];

  const filteredProducts = activeFilter === "All Collections" 
    ? products 
    : products.filter(p => p.category === activeFilter);

  const handleInquiry = (productTitle: string) => {
    const message = encodeURIComponent(`Hello Shaan's Resin, I'm interested in the ${productTitle}!`);
    window.open(`https://wa.me/2349015868517?text=${message}`, '_blank');
  };

  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto space-y-16 lg:space-y-24">
        {/* Header Section */}
        <div className="space-y-6 pt-10">
          <h1 className="text-5xl md:text-7xl font-headline font-black text-on-surface tracking-tight">
            Curated <span className="italic text-primary-container">Creations</span>
          </h1>
          <p className="text-lg text-on-surface-variant font-body max-w-2xl leading-relaxed">
            Handcrafted resin art where every pour tells a story. From bespoke personal keepsakes to ethereal home accents, explore our latest collection of functional art.
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 pb-2">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Filter By:</span>
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all duration-300 border ${
                  activeFilter === cat 
                    ? 'bg-primary-container border-primary-container text-on-primary-container shadow-md' 
                    : 'bg-white/50 border-stone-200 text-on-surface hover:border-primary-container/40 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <div key={product.id} className="group space-y-6 flex flex-col">
              <div className={`relative w-full ${product.aspectRatio} bg-stone-100 rounded-2xl overflow-hidden cursor-pointer shadow-sm`}>
                <Image 
                  src={product.image} 
                  alt={product.title} 
                  fill 
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                />
              </div>
              <div className="space-y-3 grow flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">
                  {product.category}
                </span>
                <h3 className="text-xl md:text-2xl font-headline font-black text-on-surface leading-tight">
                  {product.title}
                </h3>
                <p className="text-sm font-body text-on-surface-variant leading-relaxed opacity-80 grow">
                  {product.description}
                </p>
                <div className="pt-4 flex items-center justify-end border-t border-stone-100 mt-auto">
                  <button 
                    onClick={() => handleInquiry(product.title)}
                    className="px-6 py-2 border border-stone-200 hover:border-primary-container hover:bg-primary-container/5 rounded-full text-[10px] font-black uppercase tracking-widest text-on-surface transition-all duration-300"
                  >
                    {product.action}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="mt-32 pt-20 border-t border-stone-200 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-6 lg:col-span-5 space-y-8 order-2 md:order-1 relative z-10">
            <h2 className="text-4xl md:text-6xl font-headline font-black text-on-surface leading-tight">
              The Art of <br/><span className="italic">Slow Craft</span>
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed font-body">
              Every piece at Shaan's Resin is poured individually, taking up to 72 hours to cure into its final crystal state. We believe in the beauty of patience and the unique character found only in hand-manipulated materials.
            </p>
            <a href="#custom-order" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary-container transition-colors border-b border-on-surface/20 hover:border-primary-container pb-1">
              Learn about our process <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
          <div className="md:col-span-6 lg:col-span-7 relative h-[600px] rounded-[32px] overflow-hidden shadow-2xl order-1 md:order-2">
            <Image 
              src="/artisan.png" 
              alt="Artisan crafting resin art" 
              fill 
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
