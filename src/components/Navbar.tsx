"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm transition-all duration-500 border-b border-stone-200/5 py-4 lg:py-6">
      <div className="flex justify-between items-center px-8 md:px-16 max-w-full mx-auto">
        <Link href="/" className="leading-tight tracking-tight scale-90 lg:scale-100 transition-transform hover:scale-105 duration-300">
          <Logo />
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12">
          <Link href="#home" className="font-serif text-[17px] tracking-wide text-primary-container font-black hover:text-primary transition-all duration-300 border-b-2 border-primary-container pb-0.5">
            Home
          </Link>
          <Link href="#gallery" className="font-serif text-[17px] tracking-wide text-tertiary hover:text-primary-container transition-all duration-300 hover:scale-105">
            Shop
          </Link>
          <Link href="#gallery" className="font-serif text-[17px] tracking-wide text-tertiary hover:text-primary-container transition-all duration-300 hover:scale-105">
            Gallery
          </Link>
          <Link href="#custom-order" className="font-serif text-[17px] tracking-wide text-tertiary hover:text-primary-container transition-all duration-300 hover:scale-105 font-bold">
            Custom Order
          </Link>
          <Link href="#contact" className="font-serif text-[17px] tracking-wide text-tertiary hover:text-primary-container transition-all duration-300 hover:scale-105">
            Contact
          </Link>
        </div>

        {/* Action Buttons & Burger */}
        <div className="flex items-center space-x-6 text-primary">
          <a href="#gallery" className="flex items-center justify-center p-2.5 rounded-full bg-primary-container/10 hover:bg-primary-container/20 transition-all hover:scale-110 shadow-sm cursor-pointer">
            <span className="material-symbols-outlined text-[26px] font-light">shopping_bag</span>
          </a>
          
          <button 
            onClick={toggleMenu}
            className="md:hidden relative z-60 flex items-center justify-center p-2 bg-primary-container/10 hover:bg-primary-container/20 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-3xl font-light">{isOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div 
        className={`md:hidden fixed inset-0 z-40 bg-surface flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-95'
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-8 w-full px-6">
          <Link onClick={toggleMenu} href="#home" className="text-4xl font-headline font-black text-on-surface hover:text-primary-container transition-colors tracking-tight">Home</Link>
          <Link onClick={toggleMenu} href="#gallery" className="text-4xl font-headline font-black text-on-surface hover:text-primary-container transition-colors tracking-tight">Shop</Link>
          <Link onClick={toggleMenu} href="/gallery" className="text-4xl font-headline font-black text-on-surface hover:text-primary-container transition-colors tracking-tight">Gallery</Link>
          <Link onClick={toggleMenu} href="#custom-order" className="text-4xl font-headline font-black text-primary-container hover:text-primary transition-colors tracking-tight">Custom Order</Link>
          <Link onClick={toggleMenu} href="#contact" className="text-4xl font-headline font-black text-on-surface hover:text-primary-container transition-colors tracking-tight">Contact</Link>
          
          <div className="pt-12 flex gap-8">
            <a href="https://www.instagram.com/shaan_resin" className="p-4 bg-primary-container/10 rounded-full text-primary-container border border-primary-container/20 shadow-sm cursor-pointer hover:bg-primary-container/20 transition-colors">
              <span className="material-symbols-outlined text-3xl">camera</span>
            </a>
            <a href="https://wa.me/2349015868517" className="p-4 bg-primary-container/10 rounded-full text-primary-container border border-primary-container/20 shadow-sm cursor-pointer hover:bg-primary-container/20 transition-colors">
              <span className="material-symbols-outlined text-3xl">chat</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
